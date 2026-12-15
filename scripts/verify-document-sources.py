"""Compare original files, the index, published copies and collection after a build."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import json

ROOT = Path(__file__).resolve().parents[1]


def read_json(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))


def check(condition, message):
    if not condition:
        raise ValueError(message)


def copies(name, expected):
    for directory in ("public", "dist"):
        path = ROOT / directory / name
        check(path.read_bytes() == expected, f"Copy differs: {path}")


def verify():
    docs = read_json("src/documents-index.json")
    images = {i["id"]: i for i in read_json("source-documents/image-provenance.json")}
    name = "documents/YellowRain-Complete-Design-Collection.md"
    collection = (ROOT / "public" / name).read_bytes()
    copies(name, collection)
    collection = collection.decode("utf-8")
    manifest = list(images.values())
    check(read_json('src/image-index.json') == manifest, 'Image index differs')
    for directory in ('public', 'dist'):
        check(read_json(directory + '/images/manifest.json') == manifest, 'Image download manifest differs')
        files = {p.relative_to(ROOT / directory).as_posix() for p in (ROOT / directory / 'images/originals').rglob('*') if p.is_file()}
        check(files == {i['file'] for i in manifest}, 'Unexpected artwork in ' + directory)
    for image in manifest:
        original = (ROOT / 'public' / image['file']).read_bytes()
        copies(image['file'], original)
        check(sha256(original).hexdigest() == image['sha256'], image['file'])
        check('/' + image['file'] + ')' in collection, image['id'])
    for doc in docs:
        slug = doc["slug"]
        data = (ROOT / "source-documents" / (slug + ".md")).read_bytes().replace(b"\r\n", b"\n")
        text = data.decode("utf-8")
        check(len(text) == doc["characters"] and sha256(data).hexdigest() == doc["sha256"], slug)
        copies(doc["file"], data)
        source = doc.get("local")
        if source:
            original = ROOT / source["path"]
            check(sha256(original.read_bytes()).hexdigest() == source["sha256"], source["path"])
            check(source["bodySha256"] == doc["sha256"], slug)
            if "entry" in source:
                copies(doc["download"], original.read_bytes())
                with ZipFile(original) as archive:
                    check(archive.read(source["entry"]) == data, source["entry"])
                    files = {source["entry"]} | {a["path"] for a in source["attachments"]}
                    check({i.filename for i in archive.infolist() if not i.is_dir()} == files, "ZIP file list")
                    for item in source["attachments"]:
                        name = item["path"]
                        check(sha256(archive.read(name)).hexdigest() == item["sha256"], name)
                        image = images[item["imageId"]]
                        image_data = (ROOT / "public" / image["file"]).read_bytes()
                        copies(image["file"], image_data)
                        check(sha256(image_data).hexdigest() == image["sha256"], image["file"])
                        href = name.replace(" ", "%20")
                        check(any(i["href"] == href and i["file"] == image["file"] for i in doc["attachments"]), href)
                        check(f"]({href})" in text, href)
                        text = text.replace(f"]({href})", f"](https://pannic17.github.io/GD-YellowRain/{image['file']})")
            else:
                check(original.read_bytes() == data, source["path"])
        elif doc["download"]:
            copies(doc["download"], (ROOT / "source-documents" / Path(doc["download"]).name).read_bytes())
        check(text in collection, f"Full text missing from collection: {slug}")
    report = read_json("src/content-report.json")
    check(report["documents"] == len(docs), "Document count")
    check(report["characters"] == sum(d["characters"] for d in docs), "Character count")
    check([d["slug"] for d in docs] == [d["slug"] for d in read_json("source-documents/manifest.json")], "Index")
    copies("documents/YellowRain-Vertical-Slice-Roadmap.md", (ROOT / "ROADMAP.md").read_bytes())
    print(f"Verified {len(docs)} documents, original downloads, archive contents and collection.")


if __name__ == "__main__":
    verify()

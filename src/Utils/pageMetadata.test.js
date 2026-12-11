import { getRouteMetadata, renderMetadata } from "./pageMetadata.mjs";
import Items from "./Items";

test("normalizes trailing slashes and keeps project-specific sharing details", () => {
  const metadata = getRouteMetadata("/project/1/", Items);
  expect(metadata.title).toBe("JustMalikBeats | Zackary Brown");
  expect(metadata.url).toBe("https://zackarybrown.net/project/1/");
  expect(metadata.image).toContain("w_1200,h_630,c_pad");
  expect(metadata.imageAlt).toContain("JustMalikBeats");
  expect(metadata.noIndex).toBe(false);
});

test("unknown routes and invalid project IDs are not indexable", () => {
  for (const path of ["/missing", "/project/1abc", "/project/99999"]) {
    const metadata = getRouteMetadata(path, Items);
    expect(metadata.noIndex).toBe(true);
    expect(metadata.title).toContain("Page not found");
  }
});

test("project text cannot break out of sharing metadata attributes or titles", () => {
  const metadata = getRouteMetadata("/project/99", [
    {
      id: 99,
      title: 'A "quoted" <project>',
      description: 'A description with "quotes", <markup> & punctuation.',
      mainImage: "https://example.com/preview.png",
    },
  ]);
  const html = renderMetadata(metadata);
  expect(html).not.toContain("<project>");
  expect(html).not.toContain("<markup>");
  expect(html).toContain("&quot;quotes&quot;");
  expect(html).toContain("&amp; punctuation.");
});

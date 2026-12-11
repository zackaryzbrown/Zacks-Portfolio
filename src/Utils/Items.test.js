import Items from "./Items";
import { resumeData } from "./ResumeData";
import { RESUME_LINK, SITE_PROFILE, SOCIAL_LINKS } from "./SiteContent";

const findProject = (title) =>
  Items.find((project) => project.title === title);

const findResumeProject = (title) =>
  resumeData.featuredExperience[0].projects.find(
    (project) => project.title === title,
  );

test("My Personal Accountant points to its correctly spelled repository", () => {
  const expectedUrl =
    "https://github.com/zackaryzbrown/PersoanlAccountant";

  expect(findProject("My Personal Accountant").codeLink).toBe(expectedUrl);
  expect(findResumeProject("My Personal Accountant").href).toBe(expectedUrl);
});

test("all resume calls to action can use the published resume PDF", () => {
  expect(RESUME_LINK).toBe("/resume/Zackary-Brown-Resume.pdf");
});

test("MHKTraining exposes its public case study without a GitHub code link", () => {
  const project = findProject("MHKTraining");

  expect(project.liveLink).toBe("https://mhktraining.com/");
  expect(project.caseStudyLink).toBe(
    "https://zbweb.solutions/work/mhk-training",
  );
  expect(project.codeLink).toBeUndefined();
  expect(findResumeProject("MHKTraining")).toMatchObject({
    href: "https://zbweb.solutions/work/mhk-training",
    ctaLabel: "View public case study ->",
  });
});

test("Pong points to its verified public repository", () => {
  expect(findProject("Pong").codeLink).toBe(
    "https://github.com/zackaryzbrown/Pong",
  );
});

test("recruiter contact links use the published site and complete phone digits", () => {
  expect(findResumeProject("A Child's Perspective").href).toBe(
    "https://a-childs-perspective.com/",
  );
  expect(SITE_PROFILE.phoneHref).toBe("tel:+15053588607");
  expect(SITE_PROFILE.phoneDisplay).toBe("+1 505 358 8607");
  expect(SOCIAL_LINKS.map(({ key }) => key)).toEqual(["linkedin", "github"]);
});

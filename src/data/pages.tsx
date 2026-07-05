import CoverPage from "../components/pages/CoverPage";

const PlaceholderPage = () => (
  <div className="flex h-full items-center justify-center">
    <h1 className="text-4xl font-bold text-white">
      Placeholder
    </h1>
  </div>
);

export const pages = {
  cover: CoverPage,
  about: PlaceholderPage,
  skills: PlaceholderPage,
  projects1: PlaceholderPage,
  projects2: PlaceholderPage,
  setup: PlaceholderPage,
  contact: PlaceholderPage,
  conclusion: PlaceholderPage,
};
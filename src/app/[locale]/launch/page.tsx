import { LaunchScreen } from "@/components/launch/LaunchScreen";
import { pageMetadata } from "@/lib/seo";
import HomePage from "../page";

/** For the website launch event only: the launch screen over the real home page. Not linked from the site and hidden from search engines. */
export const generateMetadata = () => pageMetadata("/launch", undefined, { index: false });
// The home page underneath reads officials from the database.
export const revalidate = 60;

export default function LaunchPage() {
  return (
    <>
      <LaunchScreen />
      <HomePage />
    </>
  );
}

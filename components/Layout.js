import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children, title, description }) {
  const pageTitle = title ? `${title} | Alex Morgan` : "Alex Morgan | Full-Stack Developer";
  const pageDescription =
    description || "Portfolio of Alex Morgan, a full-stack developer building web applications with React and Next.js.";

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>
      <div className="page">
        <Navbar />
        <main className="main">{children}</main>
        <Footer />
      </div>
    </>
  );
}

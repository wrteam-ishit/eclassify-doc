import MDXComponents from "@theme-original/MDXComponents";
import Ver from "@site/src/components/Ver";
import ExtLink from "@site/src/components/ExtLink";
import Shot from "@site/src/components/Shot";
import Swatch from "@site/src/components/Swatch";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import DocBanner from "@site/src/components/doc-banner/DocBanner";

// Registered globally so docs can use them without an import.
export default {
  ...MDXComponents,
  Ver,
  ExtLink,
  Shot,
  Swatch,
  DocBanner,
  Tabs,
  TabItem,
};

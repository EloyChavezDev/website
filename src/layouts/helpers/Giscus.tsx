import React from "react";
import Giscus from "@giscus/react";

const GiscusComments = ({ className }: { className?: string }) => {
  return (
    <div className={className}>
      <Giscus
        id="comments"
        repo="EloyChavezDev/website"
        repoId="R_kgDOPzQ0Nw"
        category="General"
        categoryId="DIC_kwDOPzQ0N84C6exz"
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme="preferred_color_scheme"
        lang="es"
        loading="lazy"
      />
    </div>
  );
};

export default GiscusComments;

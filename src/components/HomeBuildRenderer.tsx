"use client";

import React from "react";
import { useSiteBuild } from "@/components/BuildPreviewProvider";
import CurrentHomeBuild from "@/components/builds/CurrentHomeBuild";
import TransformationHomeBuild from "@/components/builds/TransformationHomeBuild";
import ElevationHomeBuild from "@/components/builds/ElevationHomeBuild";
import ModernHomeBuild from "@/components/builds/ModernHomeBuild";

/** Switches homepage layout based on the active build (Transformation is live default). */
export default function HomeBuildRenderer() {
  const { build } = useSiteBuild();

  switch (build) {
    case "current":
      return <CurrentHomeBuild />;
    case "elevation":
      return <ElevationHomeBuild />;
    case "modern":
      return <ModernHomeBuild />;
    case "transformation":
    default:
      return <TransformationHomeBuild />;
  }
}

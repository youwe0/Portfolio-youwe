"use client";
import dynamic from "next/dynamic";
import { Component, Suspense, type ReactNode } from "react";
import { useStore } from "@/lib/store";
import { Loader } from "./ui/Loader";
import { Nav } from "./ui/Nav";
import { Overlays } from "./ui/Overlays";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false, loading: () => <Loader /> });

class Boundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Experience() {
  const failWebgl = useStore((s) => s.failWebgl);
  return (
    <div className="fixed inset-0 bg-charcoal">
      <Boundary onError={failWebgl}>
        <Suspense fallback={<Loader />}>
          <Scene />
        </Suspense>
        <Loader />
      </Boundary>
      <Nav />
      <Overlays />
    </div>
  );
}

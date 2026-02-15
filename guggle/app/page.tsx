import Image from "next/image";

import { Globe } from "@/components/ui/globe"

import { Home, Search, Settings } from "lucide-react"

import { Dock, DockIcon } from "@/components/ui/dock"

import { AuroraText } from "@/components/ui/aurora-text"

export default function Homer() {
  return <Dock>
  <DockIcon>
    <Home />
  </DockIcon>
  <DockIcon>
    <Settings />
  </DockIcon>
  <DockIcon>
    <Search />
  </DockIcon>
</Dock>
}


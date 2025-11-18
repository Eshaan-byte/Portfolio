'use client'

import OnekoCat from '@/components/OnekoCat'
import ResizablePortfolioNavigation from '@/components/MainNavigation'
import { MasonryGrid } from '@/components/MasonryGrid'
import FadeIn from '@/components/FadeIn'
import { Project } from '@/types/project'

interface ProjectsListClientProps {
  projects: Project[]
}

export default function ProjectsListClient({ projects }: ProjectsListClientProps) {

  return (
      <div className="min-h-screen w-full bg-white dark:bg-black">
        <ResizablePortfolioNavigation />
        <OnekoCat />
          
          {/* Page Header */}
          <div className="w-full relative bg-neutral-50/30 dark:bg-neutral-900/30 border-b border-neutral-200 dark:border-neutral-700 pt-20 sm:pt-24">
            <div className="px-6 sm:px-8 md:px-16 lg:px-20 py-12 sm:py-16 md:py-20">
              <div className="max-w-6xl mx-auto">
                <FadeIn delay={0.1} duration={0.5}>
                  <div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[family-name:var(--font-instrument-serif)] font-medium mb-6 sm:mb-8 text-center leading-tight">proof of work</h1>
                  </div>
                </FadeIn>
                <FadeIn delay={0.2} duration={0.5}>
                  <div>
                    <p className="text-neutral-600 dark:text-neutral-400 text-lg sm:text-xl md:text-2xl text-center max-w-3xl mx-auto leading-relaxed">
                      Web apps, AI tools, and open source contributions that solve real problems.
                    </p>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>

          {/* Section Transition */}
          <div className="w-full h-8 sm:h-12 lg:h-16 bg-gradient-to-b from-neutral-50/30 dark:from-neutral-900/30 to-neutral-100 dark:to-[#161616]"></div>

          {/* Masonry Grid */}
          <div className="relative">
            <MasonryGrid projects={projects} />
          </div>
        </div>
  )
}

import { BuildSummary } from '@/components/BuildSummary'
import { ClassStrip } from '@/components/ClassStrip'
import { TalentOrder } from '@/components/TalentOrder'
import { TalentTree } from '@/components/TalentTree'
import { getClass, hasTalentData } from '@/data/roster'
import { useTalentBuild } from '@/talents/useTalentBuild'
import { Navigate, useParams } from 'react-router'

export function Calculator() {
  const { classId } = useParams()
  const cls = getClass(classId)

  if (!cls) return <Navigate to="/" replace />
  return <ClassCalculator key={cls.id} classId={cls.id} />
}

/**
 * Split from the route component so the build state hook only ever runs with a
 * resolved class, and remounts cleanly when the class changes.
 */
function ClassCalculator({ classId }: { classId: string }) {
  const cls = getClass(classId)!
  const { state, spend, refund, resetTree, resetAll } = useTalentBuild(cls)

  return (
    <div
      style={
        {
          '--color-class': cls.color,
          '--cell': '48px',
          '--gap': '14px',
        } as React.CSSProperties
      }
      className="mx-auto max-w-[1600px] space-y-4 px-4 py-5 sm:px-6"
    >
      <ClassStrip activeId={cls.id} />

      {/* The class name is rendered inside BuildSummary so it sits on a
          surface — loose over the background art it wouldn't hold contrast in
          the darker class colours. */}
      <h1 className="sr-only">{cls.name} talent calculator</h1>

      {!hasTalentData(cls) ? (
        <p className="rounded-[var(--radius-card)] border border-dashed border-border-strong bg-card/92 p-8 text-center text-muted-foreground backdrop-blur-sm">
          Talent data for {cls.name} hasn&apos;t been added yet. Pick another class above.
        </p>
      ) : (
        <>
          <BuildSummary cls={cls} state={state} onResetAll={resetAll} />

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="grid gap-4 lg:grid-cols-3">
              {cls.trees.map((tree) => (
                <TalentTree
                  key={tree.id}
                  cls={cls}
                  build={state.build}
                  tree={tree}
                  onSpend={spend}
                  onRefund={refund}
                  onReset={resetTree}
                />
              ))}
            </div>

            <TalentOrder cls={cls} state={state} className="self-start" />
          </div>
        </>
      )}
    </div>
  )
}

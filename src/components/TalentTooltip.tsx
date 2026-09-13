import type { Talent, TalentTree, WowClass } from "@/data/types";
import { canRefund, describeRank, pointsRemaining, prereqOf, prereqMet, rankOf, tierCost, tierUnlocked, type Build } from "@/talents/rules";

type Props = {
  cls: WowClass;
  build: Build;
  tree: TalentTree;
  talent: Talent;
};

/** Tooltip body: what the talent does now, what it costs, and what blocks it. */
export function TalentTooltipContent({ cls, build, tree, talent }: Props) {
  const rank = rankOf(build, tree.id, talent.id);
  const tierOk = tierUnlocked(cls, build, tree.id, talent.pos.row);
  const prereq = prereqOf(tree, talent);
  const prereqOk = prereqMet(build, tree, talent);
  const maxed = rank >= talent.maxRank;
  const broke = pointsRemaining(cls, build) <= 0;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-semibold text-foreground">{talent.name}</span>
        <span className="shrink-0 font-mono text-xs text-muted-foreground">
          {rank}/{talent.maxRank}
        </span>
      </div>

      <p className="text-muted-foreground">{describeRank(talent, Math.max(rank, 1))}</p>

      {rank > 0 && !maxed && (
        <p className="border-t border-border pt-2 text-muted-foreground">
          <span className="font-medium text-foreground/80">Next rank: </span>
          {describeRank(talent, rank + 1)}
        </p>
      )}

      {(!tierOk || !prereqOk || (broke && !maxed)) && (
        <ul className="space-y-0.5 border-t border-border pt-2 text-xs text-destructive">
          {!tierOk && (
            <li>
              Requires {tierCost(cls, talent.pos.row)} points in {tree.name}
            </li>
          )}
          {!prereqOk && prereq && (
            <li>
              Requires {prereq.maxRank} points in {prereq.name}
            </li>
          )}
          {/* Only worth saying once the talent is otherwise takeable — a
              locked tier is the more useful explanation on its own. */}
          {tierOk && prereqOk && broke && <li>No talent points remaining</li>}
        </ul>
      )}

      {tierOk && prereqOk && (!broke || maxed) && (
        <p className="border-t border-border pt-2 text-xs text-muted-foreground">
          {hint(rank, maxed, !broke && !maxed, rank > 0 && !canRefund(cls, build, tree, talent))}
        </p>
      )}
    </div>
  );
}

/**
 * The footer line, which has to describe both clicks independently: a talent
 * can be open to more points while its existing points are locked in by the
 * tree below it, so "locked in" alone would be misleading at 2/3.
 */
function hint(rank: number, maxed: boolean, canLearn: boolean, lockedIn: boolean): string {
  const learn = maxed ? "Fully trained" : canLearn ? "Click to learn" : null;
  const unlearn = rank === 0 ? null : lockedIn ? "unlearn the talents below this one first" : "right click to unlearn";

  if (learn && unlearn) return `${learn} · ${unlearn}`;
  return learn ?? (unlearn ? unlearn[0].toUpperCase() + unlearn.slice(1) : "");
}

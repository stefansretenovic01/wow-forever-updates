import type { Talent, TalentTree, WowClass } from '@/data/types'
import { useCallback, useMemo } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router'
import { buildPath, decodeBuild } from './encode'
import { emptyBuild, refund, resetTree, spend, type BuildState } from './rules'

/**
 * The URL is the single source of truth for a build.
 *
 * Keeping the state in React and mirroring it into the address bar means two
 * copies that can disagree — on back/forward, on a pasted link, on a class
 * switch. Decoding straight from the URL removes that class of bug, and the
 * decode is trivial at this size. Mutations navigate with `replace` so a
 * 51-point build doesn't leave 51 history entries behind.
 */
export function useTalentBuild(cls: WowClass) {
  const { ranks } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const orderParam = searchParams.get('o') ?? undefined

  const state = useMemo(
    () => (cls.trees.length ? decodeBuild(cls, ranks, orderParam) : emptyBuild()),
    [cls, ranks, orderParam],
  )

  const commit = useCallback(
    (next: BuildState) => {
      if (next === state) return
      navigate(buildPath(cls, next), { replace: true })
    },
    [cls, navigate, state],
  )

  const actions = useMemo(
    () => ({
      spend: (tree: TalentTree, talent: Talent) => commit(spend(cls, state, tree, talent)),
      refund: (tree: TalentTree, talent: Talent) => commit(refund(cls, state, tree, talent)),
      resetTree: (treeId: string) => commit(resetTree(state, treeId)),
      resetAll: () => commit(emptyBuild()),
    }),
    [cls, commit, state],
  )

  return { state, ...actions }
}

'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronRight, X, PawPrint } from 'lucide-react'
import type { Cat, CatCategory, CatStatus, Sex } from '@/types'

interface NodeFilter {
  category?: CatCategory
  sex?: Sex
  status?: CatStatus
  fivFelv?: 'negative' | 'positive' | 'not_tested'
}

interface TreeNode {
  id: string
  label: string
  emoji: string
  children?: TreeNode[]
  filter?: NodeFilter
  description?: string
}

const TREE: TreeNode[] = [
  {
    id: 'adocoes',
    label: 'Adoções',
    emoji: '🏠',
    description: 'Gatinhos disponíveis para adoção',
    children: [
      {
        id: 'filhotes',
        label: 'Filhotes',
        emoji: '🐣',
        children: [
          { id: 'filhotes-m', label: 'Macho', emoji: '♂', filter: { category: 'filhotes', sex: 'male', status: 'available' } },
          { id: 'filhotes-f', label: 'Fêmea', emoji: '♀', filter: { category: 'filhotes', sex: 'female', status: 'available' } },
        ],
      },
      {
        id: 'adultos',
        label: 'Adultos',
        emoji: '🐱',
        children: [
          { id: 'adultos-m', label: 'Macho', emoji: '♂', filter: { category: 'adultos', sex: 'male', status: 'available' } },
          { id: 'adultos-f', label: 'Fêmea', emoji: '♀', filter: { category: 'adultos', sex: 'female', status: 'available' } },
        ],
      },
      {
        id: 'especiais',
        label: 'Especiais',
        emoji: '💜',
        children: [
          { id: 'especiais-m', label: 'Macho', emoji: '♂', filter: { category: 'casos_especiais', sex: 'male' } },
          { id: 'especiais-f', label: 'Fêmea', emoji: '♀', filter: { category: 'casos_especiais', sex: 'female' } },
        ],
      },
    ],
  },
  {
    id: 'apadrinhamento',
    label: 'Apadrinhamento',
    emoji: '💛',
    description: 'Gatinhos que precisam de padrinhos/madrinhas',
    children: [
      { id: 'abrigos', label: 'Abrigos', emoji: '🏡', filter: { status: 'shelter' } },
      { id: 'ariscos', label: 'Ariscos / Especiais', emoji: '🐈', filter: { category: 'casos_especiais' } },
      {
        id: 'fiv-felv',
        label: 'FIV/FELV',
        emoji: '🩺',
        children: [
          { id: 'fiv-m', label: 'Macho', emoji: '♂', filter: { category: 'fiv_felv', sex: 'male' } },
          { id: 'fiv-f', label: 'Fêmea', emoji: '♀', filter: { category: 'fiv_felv', sex: 'female' } },
        ],
      },
    ],
  },
  {
    id: 'quarentena',
    label: 'Entrando em Quarentena',
    emoji: '🏥',
    description: 'Recém-chegados em período de adaptação/tratamento',
    children: [
      { id: 'quarentena-m', label: 'Macho', emoji: '♂', filter: { category: 'em_tratamento', sex: 'male' } },
      { id: 'quarentena-f', label: 'Fêmea', emoji: '♀', filter: { category: 'em_tratamento', sex: 'female' } },
    ],
  },
  {
    id: 'galeria',
    label: 'Galeria de Adoção',
    emoji: '📸',
    description: 'Gatinhos que já encontraram seu lar',
    children: [
      { id: 'galeria-m', label: 'Macho', emoji: '♂', filter: { category: 'adotados', sex: 'male' } },
      { id: 'galeria-f', label: 'Fêmea', emoji: '♀', filter: { category: 'adotados', sex: 'female' } },
    ],
  },
  {
    id: 'terapia',
    label: 'Terapia de Gatinhos',
    emoji: '🫶',
    description: 'Gatinhos residentes que trazem conforto e alegria',
    children: [
      { id: 'terapia-m', label: 'Macho', emoji: '♂', filter: { status: 'shelter', sex: 'male' } },
      { id: 'terapia-f', label: 'Fêmea', emoji: '♀', filter: { status: 'shelter', sex: 'female' } },
    ],
  },
]

const CATEGORY_COLORS: Record<string, { bg: string; border: string; text: string; dot: string }> = {
  adocoes:        { bg: 'bg-green-50',  border: 'border-green-300',  text: 'text-green-800',  dot: 'bg-green-400'  },
  apadrinhamento: { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-800', dot: 'bg-yellow-400' },
  quarentena:     { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-800', dot: 'bg-orange-400' },
  galeria:        { bg: 'bg-blue-50',   border: 'border-blue-300',   text: 'text-blue-800',   dot: 'bg-blue-400'   },
  terapia:        { bg: 'bg-pink-50',   border: 'border-pink-300',   text: 'text-pink-800',   dot: 'bg-pink-400'   },
}

function getCatColor(parentId?: string) {
  if (!parentId) return CATEGORY_COLORS.adocoes
  return CATEGORY_COLORS[parentId] || CATEGORY_COLORS.adocoes
}

interface CatOrganogramProps {
  onSelectFilter: (filter: NodeFilter | null, label: string) => void
  selectedNodeId: string | null
}

function LeafNode({ node, parentId, onSelect, isSelected }: {
  node: TreeNode
  parentId: string
  onSelect: (id: string, filter: NodeFilter, label: string) => void
  isSelected: boolean
}) {
  const colors = getCatColor(parentId)
  if (!node.filter) return null
  return (
    <button
      onClick={() => onSelect(node.id, node.filter!, node.label)}
      className={`
        flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold
        transition-all duration-200
        ${isSelected
          ? 'bg-primary-400 border-primary-500 text-white shadow-primary scale-105'
          : `${colors.bg} ${colors.border} ${colors.text} hover:border-primary-400 hover:text-primary-600`
        }
      `}
    >
      <span>{node.emoji}</span>
      <span>{node.label}</span>
    </button>
  )
}

function BranchNode({ node, parentId, onLeafSelect, selectedId, depth = 0 }: {
  node: TreeNode
  parentId: string
  onLeafSelect: (id: string, filter: NodeFilter, label: string) => void
  selectedId: string | null
  depth?: number
}) {
  const [open, setOpen] = useState(true)
  const colors = getCatColor(parentId)
  const hasChildren = node.children && node.children.length > 0
  const isLeaf = !hasChildren && !!node.filter

  if (isLeaf) {
    return <LeafNode node={node} parentId={parentId} onSelect={onLeafSelect} isSelected={selectedId === node.id} />
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={() => {
          if (node.filter) onLeafSelect(node.id, node.filter, node.label)
          else setOpen(!open)
        }}
        className={`
          flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-bold
          transition-all duration-200 w-full text-left
          ${selectedId === node.id
            ? 'bg-primary-400 border-primary-500 text-white shadow-primary'
            : `bg-white ${colors.border} ${colors.text} hover:${colors.bg}`
          }
        `}
      >
        <span>{node.emoji}</span>
        <span className="flex-1">{node.label}</span>
        {hasChildren && (
          <span className={`transition-transform duration-200 ${open ? 'rotate-90' : ''}`}>
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-2 pl-4 border-l-2 border-primary-300">
              {node.children!.map((child) => (
                <BranchNode
                  key={child.id}
                  node={child}
                  parentId={parentId}
                  onLeafSelect={onLeafSelect}
                  selectedId={selectedId}
                  depth={depth + 1}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function CatOrganogram({ onSelectFilter, selectedNodeId }: CatOrganogramProps) {
  const [expandedTop, setExpandedTop] = useState<string | null>(null)

  function handleLeafSelect(id: string, filter: NodeFilter, leafLabel: string) {
    onSelectFilter(filter, leafLabel)
  }

  function handleTopToggle(nodeId: string) {
    setExpandedTop((prev) => (prev === nodeId ? null : nodeId))
  }

  return (
    <div className="w-full">
      {/* ── Root node ── */}
      <div className="flex flex-col items-center mb-0">
        <div className="bg-primary-400 text-white rounded-3xl px-8 py-4 shadow-primary text-center">
          <div className="flex items-center gap-3 justify-center">
            <PawPrint className="w-6 h-6" />
            <span className="font-display text-2xl md:text-3xl font-bold">Catgrama do Balaio</span>
            <PawPrint className="w-6 h-6" />
          </div>
          <p className="text-primary-100 text-sm mt-1">Clique em uma categoria para ver os gatinhos</p>
        </div>

        {/* Vertical line from root */}
        <div className="org-connector-v h-6 w-0.5" />
      </div>

      {/* ── Horizontal connector bar ── */}
      <div className="relative flex items-start">
        {/* Horizontal line */}
        <div
          className="absolute top-0 org-connector-h"
          style={{
            left:  `${100 / (2 * TREE.length)}%`,
            right: `${100 / (2 * TREE.length)}%`,
          }}
        />

        {/* Top-level category columns */}
        {TREE.map((node) => {
          const colors = CATEGORY_COLORS[node.id] || CATEGORY_COLORS.adocoes
          const isExpanded = expandedTop === node.id
          return (
            <div key={node.id} className="flex-1 flex flex-col items-center px-1">
              {/* Drop from horizontal bar */}
              <div className="org-connector-v h-6 w-0.5" />

              {/* Category box */}
              <button
                onClick={() => handleTopToggle(node.id)}
                className={`
                  w-full rounded-2xl border-2 px-3 py-3 text-center transition-all duration-200 shadow-card
                  ${isExpanded
                    ? 'bg-primary-400 border-primary-500 text-white shadow-primary'
                    : `bg-white ${colors.border} ${colors.text} hover:${colors.bg} hover:border-primary-400`
                  }
                `}
              >
                <div className="text-xl mb-1">{node.emoji}</div>
                <div className="font-bold text-xs leading-tight">{node.label}</div>
                {node.description && (
                  <div className={`text-[10px] mt-0.5 leading-tight hidden md:block ${isExpanded ? 'text-primary-100' : 'text-gray-500'}`}>
                    {node.description}
                  </div>
                )}
                <ChevronDown
                  className={`w-3.5 h-3.5 mx-auto mt-1.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Expanded sub-tree */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className={`w-full mt-2 rounded-2xl border-2 ${colors.border} ${colors.bg} p-3 flex flex-col gap-2 shadow-card`}
                  >
                    {node.children?.map((child) => (
                      <BranchNode
                        key={child.id}
                        node={child}
                        parentId={node.id}
                        onLeafSelect={handleLeafSelect}
                        selectedId={selectedNodeId}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

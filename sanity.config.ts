// import {defineConfig} from 'sanity'
import { visionTool } from '@sanity/vision'
import { apiVersion, dataset, projectId } from './lib/sanity.api'
import { previewDocumentNode } from './plugins/previewPane'
import { settingsPlugin, settingsStructure } from './plugins/settings'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { unsplashImageAsset } from 'sanity-plugin-asset-source-unsplash'

import pathType from './schemas/path'
import deckType from './schemas/deck'
import categoryType from './schemas/category'
import cardType from './schemas/card'
import blockContentType from './schemas/blockContent'
import sourceType from './schemas/source'
import settingsType from './schemas/settings'

const schemaTypes = [
  pathType,
  deckType,
  categoryType,
  cardType,
  blockContentType,
  sourceType,
  settingsType
]

export default defineConfig({
  name: 'default',
  title: 'Alten UX Academy',
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
  },
  plugins: [
    structureTool({
      structure: settingsStructure(settingsType),
      defaultDocumentNode: previewDocumentNode(),
    }),
    settingsPlugin({ type: settingsType.name }),
    unsplashImageAsset(),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})

import { createBrowserRouter } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import KnowledgeBase from '@/pages/KnowledgeBase'
import Components from '@/pages/Components'
import AIWorkspace from '@/pages/AIWorkspace'
import Settings from '@/pages/Settings'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: 'knowledge', element: <KnowledgeBase /> },
      { path: 'components', element: <Components /> },
      { path: 'ai-workspace', element: <AIWorkspace /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
])

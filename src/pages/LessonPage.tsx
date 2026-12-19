import { useParams, useSearchParams } from 'react-router-dom'
import { LessonView } from '@/components/lesson/LessonView'
import { SituationLessonView } from '@/components/situations/SituationLessonView'
import { firstRideTrack } from '@/content/academy'
import { getLesson, getTrackLesson } from '@/content/curriculum'
import NotFoundPage from './NotFoundPage'

export default function LessonPage() {
  const { moduleId, lessonId } = useParams()
  const [params] = useSearchParams()
  const onTrack = params.get('track') === firstRideTrack.id ? getTrackLesson(moduleId, lessonId) : undefined
  const found = onTrack ?? getLesson(moduleId, lessonId)
  if (!found) return <NotFoundPage />
  // A Riding Situations lesson is taught in its own seven sections around a cockpit scenario.
  if (found.lesson.situation) return <SituationLessonView key={`${found.module.id}/${found.lesson.id}`} {...found} />
  return <LessonView key={`${found.module.id}/${found.lesson.id}`} {...found} />
}

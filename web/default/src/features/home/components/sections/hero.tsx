/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { CherryStudio } from '@lobehub/icons'
import { ArrowRight, BookOpen } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { AIMISI_ASSETS } from '@/lib/aimisi-assets'
import { LEIDIANYING_ASSETS } from '@/lib/leidianying-assets'
import { useStatus } from '@/hooks/use-status'
import { Button } from '@/components/ui/button'
import { HeroTerminalDemo } from '../hero-terminal-demo'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

// Stylized three-dots indicator representing "More"
const MoreIcon = () => (
  <svg
    className='text-muted-foreground/60 group-hover:text-foreground size-6 shrink-0 transition-colors'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <circle cx='6' cy='12' r='2' fill='currentColor' />
    <circle cx='12' cy='12' r='2' fill='currentColor' />
    <circle cx='18' cy='12' r='2' fill='currentColor' />
  </svg>
)

const moodItems = [
  { label: 'Happy', asset: LEIDIANYING_ASSETS.emojiHappy },
  { label: 'Wink', asset: LEIDIANYING_ASSETS.emojiWink },
  { label: 'Question', asset: LEIDIANYING_ASSETS.emojiQuestion },
  { label: 'Sleepy', asset: LEIDIANYING_ASSETS.emojiSleepy },
  { label: 'Sad', asset: LEIDIANYING_ASSETS.emojiSad },
  { label: 'Angry', asset: LEIDIANYING_ASSETS.emojiAngry },
]

export function Hero(props: HeroProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const docsUrl =
    (status?.docs_link as string | undefined) || 'https://docs.newapi.pro'

  const renderDocsButton = () => {
    const isExternal = docsUrl.startsWith('http')
    if (isExternal) {
      return (
        <Button
          variant='outline'
          className='group border-border/50 hover:border-border hover:bg-muted/50 inline-flex h-11 items-center gap-1.5 rounded-lg px-5 text-sm font-medium'
          render={
            <a href={docsUrl} target='_blank' rel='noopener noreferrer' />
          }
        >
          <BookOpen className='text-muted-foreground/80 group-hover:text-foreground size-4 transition-colors duration-200' />
          <span>{t('Docs')}</span>
        </Button>
      )
    }
    return (
      <Button
        variant='outline'
        className='group border-border/50 hover:border-border hover:bg-muted/50 inline-flex h-11 items-center gap-1.5 rounded-lg px-5 text-sm font-medium'
        render={<Link to={docsUrl} />}
      >
        <BookOpen className='text-muted-foreground/80 group-hover:text-foreground size-4 transition-colors duration-200' />
        <span>{t('Docs')}</span>
      </Button>
    )
  }

  return (
    <section className='relative z-10 overflow-hidden px-6 pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-[8.5rem] lg:pb-24'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 opacity-50 dark:opacity-40'
        style={{
          background: [
            'radial-gradient(ellipse 62% 48% at 18% 18%, oklch(0.78 0.12 28 / 36%) 0%, transparent 72%)',
            'radial-gradient(ellipse 44% 32% at 80% 18%, oklch(0.86 0.11 190 / 30%) 0%, transparent 68%)',
            'radial-gradient(ellipse 46% 38% at 42% 86%, oklch(0.76 0.13 325 / 28%) 0%, transparent 70%)',
          ].join(', '),
        }}
      />
      <div
        aria-hidden
        className='absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_65%_54%_at_50%_28%,black_18%,transparent_100%)] bg-[size:4rem_4rem] opacity-[0.07]'
      />

      <div className='mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8'>
        {/* Left Column: Title, description, action buttons and application support */}
        <div className='flex flex-col items-start text-left lg:col-span-6'>
          {/* Top Pill Badge */}
          <div
            className='landing-animate-fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-rose-400/25 bg-rose-400/5 px-3 py-1.5 text-[11px] font-medium text-rose-700 opacity-0 shadow-xs dark:border-rose-200/20 dark:bg-rose-200/5 dark:text-rose-100'
            style={{ animationDelay: '0ms' }}
          >
            <img
              aria-hidden
              src={AIMISI_ASSETS.decorStarSmall}
              className='size-4 object-contain'
            />
            <span>aimisi · {t('AI Application Infrastructure Foundation')}</span>
          </div>

          <h1
            className='landing-animate-fade-up text-[clamp(2.25rem,4.5vw,3.25rem)] leading-[1.15] font-bold tracking-tight'
            style={{ animationDelay: '60ms' }}
          >
            {t('Unified API Gateway for')}
            <br />
            <span className='bg-gradient-to-r from-rose-500 via-cyan-400 to-amber-300 bg-clip-text text-transparent'>
              {t('Vast Range of AI Models')}
            </span>
          </h1>
          <p
            className='landing-animate-fade-up text-muted-foreground/80 mt-5 max-w-xl text-base leading-relaxed opacity-0 md:text-[15px]'
            style={{ animationDelay: '120ms' }}
          >
            {t(
              'Access a vast selection of models via a standard, unified API protocol. Power AI applications, manage digital assets, and connect the Future.'
            )}
          </p>

          <div
            className='landing-animate-fade-up mt-8 flex flex-wrap items-center gap-3 opacity-0'
            style={{ animationDelay: '180ms' }}
          >
            {props.isAuthenticated ? (
              <>
                <Button
                  className='group h-11 rounded-lg px-5 text-sm font-medium'
                  render={<Link to='/dashboard' />}
                >
                  {t('Go to Dashboard')}
                  <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
                </Button>
                {renderDocsButton()}
              </>
            ) : (
              <>
                <Button
                  className='group h-11 rounded-lg px-5 text-sm font-medium'
                  render={<Link to='/sign-up' />}
                >
                  {t('Get Started')}
                  <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
                </Button>
                <Button
                  variant='outline'
                  className='border-border/50 hover:border-border hover:bg-muted/50 h-11 rounded-lg px-5 text-sm font-medium'
                  render={<Link to='/pricing' />}
                >
                  {t('View Pricing')}
                </Button>
                {renderDocsButton()}
              </>
            )}
          </div>

          {/* Supported Apps (参考图二样式，进行卡片化和信息扩充设计，增加视觉高度) */}
          <div
            className='landing-animate-fade-up mt-10 w-full max-w-xl opacity-0'
            style={{ animationDelay: '240ms' }}
          >
            <div className='mb-4 flex flex-col gap-1'>
              <span className='text-muted-foreground/50 text-[10px] font-bold tracking-[0.15em] uppercase'>
                {t('Supported Applications')}
              </span>
              <p className='text-muted-foreground/60 text-xs leading-relaxed'>
                {t(
                  'Supports one-click configuration and perfectly adapts to aimisi multi-protocol configuration.'
                )}
              </p>
            </div>
            <div className='flex flex-wrap items-center gap-3'>
              {/* Cherry Studio */}
              <a
                href='https://cherry-ai.com'
                target='_blank'
                rel='noopener noreferrer'
                className='group border-border/40 bg-muted/15 text-foreground/80 hover:border-border hover:bg-muted/30 hover:text-foreground flex items-center gap-3 rounded-full border px-5 py-2.5 text-sm font-medium shadow-[0_1px_2.5px_rgba(0,0,0,0.01)] backdrop-blur-xs transition-all duration-300 hover:scale-[1.02]'
              >
                <CherryStudio.Color size={24} className='shrink-0' />
                <span>Cherry Studio</span>
              </a>

              {/* CC Switch */}
              <a
                href='https://ccswitch.io'
                target='_blank'
                rel='noopener noreferrer'
                className='group border-border/40 bg-muted/15 text-foreground/80 hover:border-border hover:bg-muted/30 hover:text-foreground flex items-center gap-3 rounded-full border px-5 py-2.5 text-sm font-medium shadow-[0_1px_2.5px_rgba(0,0,0,0.01)] backdrop-blur-xs transition-all duration-300 hover:scale-[1.02]'
              >
                <img
                  src='https://ccswitch.io/favicon.png'
                  alt='CC Switch'
                  className='size-6 shrink-0 rounded-md object-contain'
                  onError={(e) => {
                    // Fallback to a styled text avatar if the remote favicon fails to load in sandbox or local environments
                    e.currentTarget.style.display = 'none'
                    const fallback = e.currentTarget.nextSibling as HTMLElement
                    if (fallback) fallback.style.display = 'flex'
                  }}
                />
                <span
                  style={{ display: 'none' }}
                  className='size-6 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-[10px] font-bold text-blue-600 dark:bg-blue-400/10 dark:text-blue-400'
                >
                  CC
                </span>
                <span>CC Switch</span>
              </a>

              {/* "更多" */}
              <div className='group border-border/40 bg-muted/15 text-foreground/55 hover:border-border hover:bg-muted/30 hover:text-foreground flex cursor-default items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-medium shadow-[0_1px_2.5px_rgba(0,0,0,0.01)] backdrop-blur-xs transition-all duration-300 hover:scale-[1.02]'>
                <MoreIcon />
                <span>{t('More Apps')}</span>
              </div>
            </div>
          </div>

          <div
            className='landing-animate-fade-up mt-6 w-full max-w-xl opacity-0'
            style={{ animationDelay: '300ms' }}
          >
            <div className='border-border/45 bg-background/55 flex items-center gap-2 overflow-hidden rounded-2xl border px-3 py-2 shadow-xs backdrop-blur-sm'>
              <span className='bg-muted/70 flex size-8 shrink-0 items-center justify-center rounded-xl'>
                <img
                  src={LEIDIANYING_ASSETS.iconNotification}
                  alt=''
                  className='size-5 object-contain'
                />
              </span>
              <div className='flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden'>
                {moodItems.map((item) => (
                  <span
                    key={item.label}
                    className='bg-background/70 flex size-8 shrink-0 items-center justify-center rounded-xl border'
                    aria-label={item.label}
                  >
                    <img
                      src={item.asset}
                      alt=''
                      className='size-7 object-contain'
                    />
                  </span>
                ))}
              </div>
              <span className='bg-muted/60 hidden items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium sm:flex'>
                <img
                  src={LEIDIANYING_ASSETS.iconCheck}
                  alt=''
                  className='size-4 object-contain'
                />
                Ready
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Terminal API Demo */}
        <div
          className='landing-animate-fade-up flex w-full justify-center opacity-0 lg:col-span-6'
          style={{ animationDelay: '320ms' }}
        >
          <div className='relative isolate mt-4 w-full max-w-[34rem] lg:mt-0'>
            <div
              aria-hidden
              className='absolute -top-8 right-4 left-8 z-0 h-52 rounded-full bg-rose-400/10 blur-3xl dark:bg-cyan-200/10'
            />
            <img
              aria-hidden
              src={AIMISI_ASSETS.decorCloud}
              className='pointer-events-none absolute -top-7 right-12 z-0 hidden w-24 opacity-70 drop-shadow-md sm:block'
            />
            <img
              aria-hidden
              src={AIMISI_ASSETS.decorSaturn}
              className='pointer-events-none absolute top-5 left-2 z-0 hidden w-20 -rotate-12 opacity-75 drop-shadow-md sm:block'
            />
            <img
              aria-hidden
              src={AIMISI_ASSETS.decorNote}
              className='pointer-events-none absolute top-28 right-0 z-0 hidden w-12 rotate-12 opacity-60 drop-shadow sm:block'
            />
            <div className='relative mx-auto flex w-full flex-col items-center justify-start gap-4 lg:min-h-[28rem] lg:items-end lg:justify-center'>
              <div className='relative z-10 flex size-56 items-center justify-center rounded-[2rem] border border-rose-300/25 bg-background/55 shadow-2xl shadow-rose-900/10 backdrop-blur-md sm:size-64 lg:absolute lg:top-2 lg:z-20 dark:border-cyan-100/15 dark:bg-background/35'>
                <img
                  src={AIMISI_ASSETS.heroGirl}
                  alt='aimisi gateway avatar'
                  className='size-44 object-contain drop-shadow-xl sm:size-52'
                />
                <img
                  aria-hidden
                  src={AIMISI_ASSETS.buttonRead}
                  className='absolute -right-4 bottom-7 w-24 rotate-6 drop-shadow-lg sm:-right-10 sm:bottom-8 sm:w-28'
                />
                <img
                  aria-hidden
                  src={AIMISI_ASSETS.themeGem}
                  className='absolute top-8 -left-3 w-10 -rotate-12 drop-shadow sm:-left-5 sm:w-12'
                />
                <img
                  aria-hidden
                  src={AIMISI_ASSETS.decorHeart}
                  className='absolute -bottom-3 left-10 w-10 rotate-12 drop-shadow sm:-bottom-4 sm:w-12'
                />
                <img
                  aria-hidden
                  src={AIMISI_ASSETS.decorCrossStar}
                  className='absolute top-4 right-8 w-8 rotate-12 drop-shadow'
                />
              </div>
              <HeroTerminalDemo className='relative z-20 w-full lg:z-30 lg:mt-64' />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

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
import { useTranslation } from 'react-i18next'
import { AIMISI_ASSETS } from '@/lib/aimisi-assets'
import { useSystemConfig } from '@/hooks/use-system-config'
import { Skeleton } from '@/components/ui/skeleton'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='relative grid h-svh max-w-none overflow-hidden'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_44%_at_20%_18%,oklch(0.78_0.12_28_/_18%)_0%,transparent_68%),radial-gradient(ellipse_36%_28%_at_78%_22%,oklch(0.86_0.11_190_/_16%)_0%,transparent_65%)]'
      />
      <div
        aria-hidden
        className='absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_58%_50%_at_50%_28%,black_18%,transparent_100%)] bg-[size:4rem_4rem] opacity-[0.05]'
      />
      <img
        aria-hidden
        src={AIMISI_ASSETS.decorSaturn}
        className='pointer-events-none absolute top-20 left-8 hidden w-24 -rotate-12 opacity-75 drop-shadow-md md:block'
      />
      <img
        aria-hidden
        src={AIMISI_ASSETS.decorStarLarge}
        className='pointer-events-none absolute top-28 right-[18%] hidden w-10 rotate-12 opacity-80 drop-shadow md:block'
      />
      <img
        aria-hidden
        src={AIMISI_ASSETS.avatarSquareGirl}
        className='pointer-events-none absolute right-8 bottom-8 hidden w-40 opacity-90 drop-shadow-2xl lg:block'
      />
      <img
        aria-hidden
        src={AIMISI_ASSETS.decorCloud}
        className='pointer-events-none absolute right-36 bottom-20 hidden w-24 rotate-6 opacity-85 drop-shadow-xl lg:block'
      />
      <Link
        to='/'
        className='absolute top-4 left-4 z-10 flex items-center gap-2 transition-opacity hover:opacity-80 sm:top-8 sm:left-8'
      >
        <div className='relative h-8 w-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-full' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='h-8 w-8 rounded-full object-cover'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <h1 className='text-xl font-medium'>{systemName}</h1>
        )}
      </Link>
      <div className='container relative flex items-center pt-16 sm:pt-0'>
        <div className='relative mx-auto flex w-full flex-col justify-center space-y-2 rounded-2xl border bg-background/80 px-4 py-8 shadow-xl shadow-rose-950/5 backdrop-blur-md sm:w-[480px] sm:p-8 dark:bg-background/70'>
          <img
            aria-hidden
            src={AIMISI_ASSETS.themePotion}
            className='pointer-events-none absolute -top-7 -right-5 hidden w-14 rotate-12 drop-shadow-md sm:block'
          />
          {children}
        </div>
      </div>
    </div>
  )
}

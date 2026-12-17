<template >
    <div data-component="cpr-components-page" class="bg-[#F9FAFB] ">
  <div class="w-[674px] flex min-h-screen flex-col gap-10  p-4 md:p-8 dark:bg-[#0C111D]">
    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">{{ t('customRequest.copy.p342') }}</h2>

      <CprOrderStatusBanner
        flow="kinks"
        :title="t('customRequest.copy.p132')"
        :description="t('customRequest.copy.p133')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p332') },
          { label: t('customRequest.copy.p333') },
        ]"
        :filled-count="1"
      />

      <CprOrderStatusBanner
        flow="kinks"
        :title="t('customRequest.copy.p134')"
        :description="t('customRequest.copy.p135')"
        :description-extra="t('customRequest.copy.p136')"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="kinks"
        :title="t('customRequest.copy.p137')"
        :description="t('customRequest.copy.p138')"
        :description-extra="t('customRequest.copy.p139')"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="kinks"
        :title="t('customRequest.copy.p140')"
        :description="t('customRequest.copy.p141')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331'), hint: t('customRequest.copy.p334') },
          { label: t('customRequest.copy.p332') },
          { label: t('customRequest.copy.p333') },
        ]"
        :filled-count="2"
      />

      <CprOrderStatusBanner
        flow="kinks"
        :title="t('customRequest.copy.p142')"
        :description="t('customRequest.copy.p143')"
        :show-primary-action="true"
        :primary-action-text="t('customRequest.copy.p083')"
        :primary-action-icon="icons.trackingLocation"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p332'), hint: t('customRequest.copy.p335') },
          { label: t('customRequest.copy.p333') },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="kinks"
        :title="t('customRequest.copy.p142')"
        :description="t('customRequest.copy.p143')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p332'), hint: t('customRequest.copy.p335') },
          { label: t('customRequest.copy.p333') },
        ]"
        :filled-count="3"
        :active-step="3"
      />
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">{{ t('customRequest.copy.p343') }}</h2>

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p145')"
        :description="t('customRequest.copy.p146')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="1"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p132')"
        :description="t('customRequest.copy.p133')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="1"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p147')"
        :description="t('customRequest.copy.p148')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331'), hint: t('customRequest.copy.p334') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="2"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p140')"
        :description="t('customRequest.copy.p141')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331'), hint: t('customRequest.copy.p334') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="2"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p142')"
        :description="t('customRequest.copy.p149')"
        :show-primary-action="true"
        :primary-action-text="t('customRequest.copy.p079')"
        :primary-action-icon="icons.uploadCloudStatus"
        :show-secondary-action="true"
        :secondary-action-text="t('customRequest.copy.p081')"
        :secondary-action-icon="icons.clockPlus"
        secondary-action-theme="cprStatusInverse"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336'), hint: t('customRequest.copy.p339') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p152')"
        :show-primary-action="true"
        :primary-action-text="t('customRequest.copy.p079')"
        :primary-action-icon="icons.uploadCloudStatus"
        :show-secondary-action="true"
        :secondary-action-text="t('customRequest.copy.p081')"
        :secondary-action-icon="icons.clockPlus"
        secondary-action-theme="cprStatusBeside"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336'), hint: t('customRequest.copy.p339') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p142')"
        :description="t('customRequest.copy.p149')"
        :show-primary-action="true"
        :primary-action-text="t('customRequest.copy.p079')"
        :primary-action-icon="icons.uploadCloudStatus"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336'), hint: t('customRequest.copy.p340') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="3"
        :active-step="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p142')"
        :description="t('customRequest.copy.p149')"
        :show-primary-action="true"
        :primary-action-text="t('customRequest.copy.p079')"
        :primary-action-icon="icons.uploadCloudStatus"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336'), hint: t('customRequest.copy.p341') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="3"
        :active-step="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p153')"
        :description="t('customRequest.copy.p154')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336'), hint: t('customRequest.copy.p340') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p155')"
        :description="t('customRequest.copy.p156')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="4"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p157')"
        :description="t('customRequest.copy.p158')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="4"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p159')"
        :description="t('customRequest.copy.p160')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="5"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p161')"
        :description="t('customRequest.copy.p162')"
        :steps="[
          { label: t('customRequest.copy.p330') },
          { label: t('customRequest.copy.p331') },
          { label: t('customRequest.copy.p336') },
          { label: t('customRequest.copy.p337') },
          { label: t('customRequest.copy.p338') },
        ]"
        :filled-count="5"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p163')"
        :description="t('customRequest.copy.p164')"
        :description-extra="t('customRequest.copy.p165')"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p137')"
        :description="t('customRequest.copy.p138')"
        :description-extra="t('customRequest.copy.p139')"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p166')"
        :description="t('customRequest.copy.p167')"
        :description-extra="t('customRequest.copy.p168')"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p134')"
        :description="t('customRequest.copy.p135')"
        :description-extra="t('customRequest.copy.p136')"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        :title="t('customRequest.copy.p169')"
        :description="t('customRequest.copy.p168')"
        :show-steps="false"
      />
    </section>

    <!-- CPR toasts / warning / success cards (NotificationCard) -->
    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
        {{ t('customRequest.copy.p344') }}
      </h2>

      <!-- Clips order header toast (Figma 14:179811) + warning card — one stack only -->
      <div class="flex flex-col gap-3">
        <NotificationCard
          theme="cprOrderHeader"
          variant="notice"
          :closable="true"
        >
          <template #icon>
            <div
              class="flex w-14 shrink-0 items-center justify-center self-stretch bg-[rgba(197,255,241,0.9)] p-2.5"
            >
              <img :src="icons.filmClipsHeader" alt="" class="size-9" />
            </div>
          </template>
          <template #title>
            <div class="flex w-full flex-col gap-1 text-xs leading-[18px] text-[#3320C6]">
              <div class="flex gap-1 whitespace-nowrap">
                <span class="font-semibold">{{ t('customRequest.copy.p345') }}</span>
                <span>{{ t('customRequest.copy.p346') }}</span>
              </div>
              <p>{{ t('customRequest.copy.p347') }}</p>
            </div>
          </template>
        </NotificationCard>
        <NotificationCard
          theme="cprOrderAlert"
          variant="warning"
          :title="t('customRequest.copy.p170')"
          :description="t('customRequest.copy.p171')"
          :icon="icons.hourglassAlert"
          :closable="false"
        >
          <template #actions>
            <p class="w-full pt-1 pb-1 text-right text-xs text-[#bc1b06]">{{ t('customRequest.copy.p348') }}</p>
          </template>
        </NotificationCard>
      </div>

      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p172')"
        :description="t('customRequest.copy.p173')"
        :icon="icons.hourglassCyan"
        :closable="false"
      >
        <template #actions>
          <p class="w-full pt-1 pb-1 text-right text-xs text-[#0E7090]">{{ t('customRequest.copy.p348') }}</p>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p174')"
        :description="t('customRequest.copy.p175')"
        :closable="false"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#22CCEE]">
              <img :src="icons.film" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              :text="t('customRequest.copy.p093')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p177')"
        :description="t('customRequest.copy.p178')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.film" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p179')"
        :description="t('customRequest.copy.p180')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.film" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p181')"
        :description="t('customRequest.copy.p180')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.film" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p182')"
        :description="t('customRequest.copy.p180')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.film" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p183')"
        :description="t('customRequest.copy.p184')"
        :icon="icons.faceSad"
        :badge-icon="icons.alertTriangle"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p186')"
        :description="t('customRequest.copy.p187')"
        :icon="icons.faceSad"
        :closable="false"
      />

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p188')"
        :description="t('customRequest.copy.p189')"
        :icon="icons.faceSad"
        :closable="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#bc1b06]">{{ t('customRequest.copy.p350') }}</p>
            <DashboardPrimaryButton
              theme="cprToastWait"
              :text="t('customRequest.copy.p105')"
              :left-icon="icons.hourglassWait"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastRefund"
              :text="t('customRequest.copy.p106')"
              :left-icon="icons.creditCard"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p192')"
        :description="t('customRequest.copy.p193')"
        :closable="false"
        :show-icon="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#bc1b06]">{{ t('customRequest.copy.p350') }}</p>
            <DashboardPrimaryButton
              theme="cprToastAcceptClip"
              :text="t('customRequest.copy.p109')"
              :left-icon="icons.checkCircle"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastRefund"
              :text="t('customRequest.copy.p106')"
              :left-icon="icons.creditCard"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <!-- Kinks deadline extended toast for model (Figma 14:182046) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p636')"
        :description="t('customRequest.copy.p637')"
        :icon="icons.hourglassCyan"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              :text="t('customRequest.copy.p102')"
              :wrapper-overrides="toastBtnWrappers"
            >
              <template #rightIcon>
                <svg class="size-4 shrink-0 text-current" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Successfully upload media (Figma 14:179768) -->
      <NotificationCard
        theme="cprOrderInline"
        variant="success-teal"
        :title="t('customRequest.copy.p198')"
        :icon="icons.uploadTick"
        :closable="false"
      >
        <template #actions>
          <DashboardPrimaryButton
            theme="cprToastViewSource"
            :text="t('customRequest.copy.p111')"
            :left-icon="icons.eye"
            :wrapper-overrides="toastBtnWrappers"
          />
        </template>
      </NotificationCard>

      <!-- Fan: model uploaded clip / on the way (Figma 14:178622) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p638')"
        :description="t('customRequest.copy.p158')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#22CCEE]">
              <img :src="icons.uploadCloud01" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
              <template #rightIcon>
                <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Deadline extend request sent (Figma 14:179946) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p200')"
        :description="t('customRequest.copy.p201')"
        :closable="true"
        left-border-class="bg-[#22CCEE] z-[1]"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#22CCEE]">
              <img :src="icons.hourglassBadge" alt="" class="size-4" />
            </div>
          </div>
        </template>
      </NotificationCard>

      <!-- Extend deadline request toast (Figma 14:180055) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p202')"
        :description="t('customRequest.copy.p203')"
        description-class="text-sm flex-1 [text-shadow:0_0_10px_rgba(0,0,0,0.10)] pr-5 text-black"
        :closable="true"
        left-border-class="bg-[#FDB022] z-[1]"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.hourglassBadge" alt="" class="size-4" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p098')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Dispute resolution in-order alert (Figma 14:180561) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :description="t('customRequest.copy.p204')"
        :closable="false"
        :show-icon="false"
      >
        <template #actions>
          <div class="flex w-full items-end justify-end pt-2">
            <DashboardPrimaryButton
              theme="cprStartDisputeChat"
              :text="t('customRequest.copy.p127')"
              :left-icon="icons.messageAlertSquare"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p206')"
        :description="t('customRequest.copy.p207')"
        :closable="false"
        :show-icon="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#bc1b06]">{{ t('customRequest.copy.p350') }}</p>
            <DashboardPrimaryButton
              theme="cprToastRefund"
              :text="t('customRequest.copy.p108')"
              :left-icon="icons.declineX"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastAcceptDeadline"
              :text="t('customRequest.copy.p110')"
              :left-icon="icons.acceptCheck"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="success-teal"
        :title="t('customRequest.copy.p210')"
        :description="t('customRequest.copy.p211')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#2ed3b7]">
              <img :src="icons.checkBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkSuccess"
              :text="t('customRequest.copy.p102')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p212')"
        :description="t('customRequest.copy.p213')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FF4405]">
              <img :src="icons.xCloseBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              :text="t('customRequest.copy.p102')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
        {{ t('customRequest.copy.p351') }}
      </h2>

      <!-- Kinks order header toast (Figma 14:180982) + warning card — one stack only -->
      <div class="flex flex-col gap-3">
        <NotificationCard
          theme="cprOrderHeaderKinks"
          variant="warning"
          :closable="true"
        >
          <template #icon>
            <div
              class="flex w-14 shrink-0 items-center justify-center self-stretch bg-[#FEE8D6] p-2.5"
            >
              <img :src="icons.kinksHeader" alt="" class="size-9" />
            </div>
          </template>
          <template #title>
            <div class="flex w-full flex-col gap-1 text-xs leading-[18px] text-[#FF4405]">
              <div class="flex gap-1 whitespace-nowrap">
                <span class="font-semibold">{{ t('customRequest.copy.p352') }}</span>
                <span>{{ t('customRequest.copy.p346') }}</span>
              </div>
              <p>{{ t('customRequest.copy.p347') }}</p>
            </div>
          </template>
        </NotificationCard>
        <NotificationCard
          theme="cprOrderAlert"
          variant="warning"
          :title="t('customRequest.copy.p170')"
          :description="t('customRequest.copy.p214')"
          :icon="icons.hourglassAlert"
          :closable="false"
        >
          <template #actions>
            <p class="w-full pt-1 pb-1 text-right text-xs text-[#bc1b06]">{{ t('customRequest.copy.p348') }}</p>
          </template>
        </NotificationCard>
      </div>

      <NotificationCard
        theme="cprOrderAlert"
        variant="warning"
        :title="t('customRequest.copy.p172')"
        :description="t('customRequest.copy.p215')"
        :icon="icons.hourglassAlert"
        :closable="false"
      >
        <template #actions>
          <p class="w-full pt-1 pb-1 text-right text-xs text-[#bc1b06]">{{ t('customRequest.copy.p353') }}</p>
        </template>
      </NotificationCard>

      <!-- Kinks confirmed / pay now toast (Figma 14:181114) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p216')"
        :description="t('customRequest.copy.p217')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#22CCEE]">
              <img :src="icons.checkBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              :text="t('customRequest.copy.p096')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Kinks fan paid toast (Figma 14:181423) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p218')"
        :description="t('customRequest.copy.p219')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#22CCEE]">
              <img :src="icons.creditCardUp" alt="" class="size-4" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Clips approved — model toast (Figma 14:189952) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="success-teal"
        :title="t('customRequest.copy.p220')"
        :icon="icons.faceHappy"
        :badge-icon="icons.infoSquare"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkSuccess"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Clips available — fan toast (Figma 14:190041) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="success-teal"
        :title="t('customRequest.copy.p643')"
        :icon="icons.faceHappy"
        :badge-icon="icons.infoSquare"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkSuccess"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Kinks creator late toast (Figma 14:182246) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p221')"
        :description="t('customRequest.copy.p222')"
        :icon="icons.faceSadAlert"
        :badge-icon="icons.alertHexagon"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p099')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Kinks no action on delay toast (Figma 14:182247) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p224')"
        :description="t('customRequest.copy.p225')"
        :icon="icons.faceSadAlert"
        :badge-icon="icons.alertHexagon"
        :closable="true"
        left-border-class="bg-[#FDB022] z-[1]"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p102')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Kinks creator late final day toast (Figma 14:182248) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p221')"
        :description="t('customRequest.copy.p226')"
        :icon="icons.faceSad"
        :badge-icon="icons.alertTriangle"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              :text="t('customRequest.copy.p099')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Kinks new order toast for model (Figma 14:181110) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        :title="t('customRequest.copy.p174')"
        :description="t('customRequest.copy.p175')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#22CCEE]">
              <img :src="icons.kinksBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              :text="t('customRequest.copy.p093')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0 text-current" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p177')"
        :description="t('customRequest.copy.p227')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.kinksBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p179')"
        :description="t('customRequest.copy.p228')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.kinksBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p181')"
        :description="t('customRequest.copy.p228')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.kinksBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        :title="t('customRequest.copy.p182')"
        :description="t('customRequest.copy.p228')"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#FDB022]">
              <img :src="icons.kinksBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p229')"
        :description="t('customRequest.copy.p230')"
        :icon="icons.faceSad"
        :badge-icon="icons.alertTriangle"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              :text="t('customRequest.copy.p095')"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p186')"
        :description="t('customRequest.copy.p231')"
        :icon="icons.faceSad"
        :closable="false"
      />

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        :title="t('customRequest.copy.p232')"
        :description="t('customRequest.copy.p189')"
        :icon="icons.faceSad"
        :closable="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#bc1b06]">{{ t('customRequest.copy.p350') }}</p>
            <DashboardPrimaryButton
              theme="cprToastWait"
              :text="t('customRequest.copy.p105')"
              :left-icon="icons.hourglassWait"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastRefund"
              :text="t('customRequest.copy.p106')"
              :left-icon="icons.creditCard"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
        {{ t('customRequest.copy.p354') }}
      </h2>

      <!-- Clips flow — blue icons, From + Message from Fan (Figma 14:178919) -->
      <CprOrderSummaryConversation
        flow="clips"
        :avatar="icons.avatarMangoes"
        :name="t('customRequest.copy.p233')"
        :email="t('customRequest.copy.p234')"
        :user-icon="icons.user"
        :file-icon="icons.file"
        :chat-icon="icons.messageDots"
        :chat-btn-wrappers="toastBtnWrappers"
        :message="t('customRequest.copy.p238')"
      />

      <!-- Kinks flow — coral icons, To + request card + Message to creator (Figma 14:181564) -->
      <CprOrderSummaryConversation
        flow="kinks"
        :avatar="icons.avatar"
        :name="t('customRequest.copy.p239')"
        :email="t('customRequest.copy.p234')"
        verified
        :user-icon="icons.user"
        :file-icon="icons.file"
        :chat-icon="icons.messageDots"
        :chat-btn-wrappers="toastBtnWrappers"
        :request-title="t('customRequest.copy.p240')"
        :request-description="t('customRequest.copy.p241')"
        :message="t('customRequest.copy.p238')"
      />

      <!-- Pricing + confirm CTA (Figma 14:181020) -->
      <CprOrderSummaryPricing
        :items="summaryPricingItems"
        :adjustment="t('customRequest.copy.p242')"
        :total="t('customRequest.copy.p243')"
        :show-confirm-button="true"
      />

      <!-- Pricing without confirm (pending payment) -->
      <CprOrderSummaryPricing
        :items="summaryPricingItems"
        :adjustment="t('customRequest.copy.p242')"
        :total="t('customRequest.copy.p243')"
        :show-confirm-button="false"
      />

      <!-- Payment (Figma 14:181447) — reuses CprIconLabel -->
      <CprOrderPayment>
        <template #primary>
          <CprIconLabel :icon="icons.calendar" :label="t('customRequest.copy.p244')">
            <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">{{ t('customRequest.copy.p355') }}</p>
          </CprIconLabel>
        </template>
        <template #secondary>
          <CprIconLabel :icon="icons.mail" :label="t('customRequest.copy.p245')">
            <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">{{ t('customRequest.copy.p356') }}</p>
          </CprIconLabel>
        </template>
        <CprIconLabel :icon="icons.markerPin" :label="t('customRequest.copy.p246')">
          <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">
            {{ t('customRequest.copy.p357') }}<br />
            {{ t('customRequest.copy.p358') }}
          </p>
        </CprIconLabel>
      </CprOrderPayment>

      <!-- Tracking information (Figma 14:181761) — reuses CprIconLabel -->
      <CprOrderTracking>
        <template #primary>
          <CprIconLabel :icon="icons.truck" :label="t('customRequest.copy.p247')">
            <a
              href="#"
              class="text-sm leading-5 text-black underline dark:text-[#e8e6e3]"
            >{{ t('customRequest.copy.p359') }}</a>
          </CprIconLabel>
        </template>
        <template #secondary>
          <CprIconLabel :icon="icons.mark" :label="t('customRequest.copy.p248')">
            <div class="flex items-center gap-2">
              <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">{{ t('customRequest.copy.p360') }}</p>
              <button
                type="button"
                class="inline-flex size-4 shrink-0 items-center justify-center border-0 bg-transparent p-0"
                :aria-label="t('customRequest.copy.p249')"
              >
                <img :src="icons.copy" alt="" class="size-4" />
              </button>
            </div>
          </CprIconLabel>
        </template>
      </CprOrderTracking>

      <!-- Tracking information — screenshot (Figma 14:181875) -->
      <CprOrderTracking>
        <template #primary>
          <CprOrderTrackingScreenshot
            :src="icons.trackingScreenshot"
            :icon="icons.monitor"
            :expand-icon="icons.expand"
          />
        </template>
      </CprOrderTracking>

      <div class="mt-8 flex w-full flex-col gap-12 border-t border-[#eaecf0] pt-8 dark:border-[#3D4749]">
        <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
          {{ t('customRequest.copy.p361') }}
        </h2>

        <!-- Message to @creator textarea (Figma 14:180839) -->
        <div class="flex w-full flex-col gap-4 p-4">
          <DashboardTextInput
            v-model="creatorMessage"
            :label-text="t('customRequest.copy.p252')"
            show-label
            type="textarea"
            text-area-rows="5"
            :placeholder="t('customRequest.copy.p253')"
            wrapper-class="!items-start !h-auto !py-2 !bg-white dark:!bg-[#181a1b]"
          />

          <!-- Delivery Options select (Figma 14:180840) -->
          <div class="flex w-full flex-col gap-1.5">
            <label class="text-sm font-medium leading-5 text-[#667085] dark:text-[#9e9589]">
              {{ t('customRequest.copy.p362') }}
            </label>
            <UnifiedSelect
              :model-value="deliveryOption"
              :options="deliveryOptions"
              variant="dashboard"
              name="cpr-delivery-options"
              dropdown-max-height="max-h-none"
              button-class="!rounded-none !rounded-t-[2px] md:!rounded-none md:!rounded-t-[2px] !border-black dark:!border-[#181a1b]"
              @update:model-value="onDeliveryOptionUpdate"
            />
          </div>

          <!-- Addon + price fields (Figma 14:180851–14:180854) -->
          <DashboardTextInput
            v-model="clipDurationPrice"
            :label-text="t('customRequest.copy.p258')"
            show-label
            left-span
            :left-span-text="t('customRequest.copy.p259')"
            :left-span-class="cprAddonLeftSpanClass"
            :placeholder="t('customRequest.copy.p260')"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />
          <DashboardTextInput
            v-model="specialRequestPrice"
            :label-text="t('customRequest.copy.p262')"
            show-label
            left-span
            :left-span-text="t('customRequest.copy.p263')"
            :left-span-class="cprAddonLeftSpanClass"
            :placeholder="t('customRequest.copy.p260')"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />
          <DashboardTextInput
            v-model="tShirtPrice"
            :label-text="t('customRequest.copy.p265')"
            show-label
            left-span
            :left-span-text="t('customRequest.copy.p266')"
            :left-span-class="cprAddonLeftSpanClass"
            :placeholder="t('customRequest.copy.p260')"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />
          <DashboardTextInput
            v-model="trouserPrice"
            :label-text="t('customRequest.copy.p268')"
            show-label
            left-span
            :left-span-text="t('customRequest.copy.p269')"
            :left-span-class="cprAddonLeftSpanClass"
            :placeholder="t('customRequest.copy.p260')"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />

          <!-- Adjustment number + steppers (Figma 14:180855) -->
          <DashboardTextInput
            v-model="adjustmentAmount"
            :label-text="t('customRequest.copy.p271')"
            show-label
            type="number"
            :show-controls="true"
            :number-step="1"
            :number-min="0"
            left-span
            :left-span-text="t('customRequest.copy.p272')"
            left-span-class="!font-normal !text-base !leading-6 !text-[#475467] dark:!text-[#b1aba0]"
            placeholder="0.00"
          />
        </div>

        <div class="flex w-full flex-col gap-10">
          <!-- Create order popup UI only (Figma 14:181061) — no open wiring yet -->
          <CreateOrderPopup
            :items="summaryPricingItems"
            :adjustment="t('customRequest.copy.p242')"
            :total="t('customRequest.copy.p243')"
          />

          <!-- Wait for @model popup UI only (Figma 14:182251) -->
          <WaitForModelPopup />

          <!-- Refund request popup UI only (Figma 14:182254) -->
          <RefundRequestPopup />

          <!-- Edit requirements / extend deadline popup UI only (Figma 14:179949) -->
          <EditRequirementsAndPricePopup />

          <!-- Decline request popup UI only (Figma 14:180057) -->
          <DeclineRequestPopup />

          <!-- Deadline extend accepted popup UI only (Figma 14:180059) -->
          <DeadlineExtendAcceptedPopup />

          <!-- Decline order form popup UI only (Figma 14:177444 / dropdown 14:177457) -->
          <DeclineOrderPopup />

          <!-- Order declined confirmation popup UI only (Figma 14:177872) -->
          <OrderDeclinedPopup />

          <!-- Block flow (Figma 14:183009 / 183011 / 183014 / 183012) — UI only -->
          <BlockPopup />
          <BlockCustomRequestResultPopup />
          <BlockOnEverythingConfirmPopup />
          <BlockOnEverythingResultPopup />

          <!-- File complaint / dispute prompt UI only (Figma 14:180524) -->
          <FileComplaintPopup />
        </div>

        <!-- Add tracking details (Figma 14:181978 / 14:182016 / 14:182017 / 14:181979 / 14:181980) -->
        <div class="flex w-full flex-col gap-4 p-4">
          <UnifiedSelect
            :model-value="trackingDetailMode"
            :options="trackingDetailOptions"
            variant="dashboard"
            name="cpr-tracking-detail-mode"
            dropdown-max-height="max-h-none"
            button-class="!h-auto !min-h-12 !items-center !gap-2.5 !rounded-t-lg !border-[#344054] !bg-white !py-2 !pl-2.5 !pr-[0.9375rem] dark:!border-[#766d61] dark:!bg-[#181a1b]"
            @update:model-value="onTrackingDetailModeUpdate"
          />

          <div
            v-if="trackingDetailMode === 'manual'"
            class="flex w-full flex-col gap-4"
          >
            <DashboardTextInput
              v-model="trackingCourier"
              :label-text="t('customRequest.copy.p247')"
              show-label
              :placeholder="t('customRequest.copy.p278')"
              show-tooltip
              :tooltip-text="t('customRequest.copy.p278')"
              tooltip-placement="top"
              :tooltip-icon="icons.helpCircle"
            />
            <DashboardTextInput
              v-model="trackingNumber"
              :label-text="t('customRequest.copy.p248')"
              show-label
              :placeholder="t('customRequest.copy.p281')"
              show-tooltip
              :tooltip-text="t('customRequest.copy.p282')"
              tooltip-placement="top"
              :tooltip-icon="icons.helpCircle"
            />
          </div>

          <ThumbnailUploader
            v-else
            :title="t('customRequest.copy.p283')"
            :subtitle="t('customRequest.copy.p284')"
            :file-info="t('customRequest.copy.p285')"
            :accept="t('customRequest.copy.p286')"
            :use-media-store="false"
            :show-selected-name="false"
            icon-variant="badge"
            full-area-click
            wrapper-class="cursor-pointer border-2 border-transparent bg-[rgba(0,0,0,0.05)] rounded-xl px-6 py-4 w-full flex flex-col items-center justify-center hover:border-[#0C111D] hover:bg-[rgba(0,0,0,0.10)] group relative dark:bg-[#181a1b]/5 dark:hover:border-[#857c6d] dark:hover:bg-[rgba(0,0,0,0.05)]"
            inner-wrapper-class="gap-3 w-full flex flex-col justify-center items-center self-stretch"
            title-class="text-sm leading-5 text-center font-normal text-[#475467] dark:text-[#b1aba0]"
            title-highlight-class="text-sm font-semibold text-[#0C111D] dark:text-[#dbd8d3]"
            file-info-class="text-[#475467] text-xs leading-[18px] text-center mb-0 dark:text-[#b1aba0]"
          />
        </div>
      </div>

      <CprButtonsShowcase />
    </section>

  <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
        {{ t('customRequest.copy.p363') }}
      </h2>

      <!-- Fan custom request form toggle (Figma 14:175321) -->
      <CprCustomRequestSettingPanel layout="row">
        <CheckboxSwitch
          id="cpr-fan-custom-request-form"
          v-model="allowFanCustomRequestForm"
          theme="cprSettingToggle"
          label=""
        />
        <div class="flex min-w-0 flex-col gap-2">
          <p
            class="text-xl font-semibold leading-[30px] text-[#0C111D] dark:text-[#dbd8d3]"
          >
            {{ t('customRequest.copy.p364') }}
          </p>
          <p
            class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
          >
            {{ t('customRequest.copy.p365') }}
          </p>
        </div>
      </CprCustomRequestSettingPanel>

      <!-- Your forms (Figma 14:175326) -->
      <CprCustomRequestSettingPanel layout="stack">
        <p
          class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
        >
          {{ t('customRequest.copy.p366') }}
        </p>
        <CprCustomRequestFormRow
          :title="t('customRequest.copy.p288')"
          :icon="icons.kinksFormTriangle"
          thumbnail-class="bg-[#FEE8D6]"
        />
        <CprCustomRequestFormRow
          :title="t('customRequest.copy.p289')"
          :icon="icons.film"
          thumbnail-class="bg-[rgba(197,255,241,0.9)]"
          :icon-class="CPR_FLOW_FIELD_ICON_CLASS.clips"
        />
      </CprCustomRequestSettingPanel>

      <!-- Edit form — Kinks (Figma 14:175352+) -->
      <p
        class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
      >
        {{ t('customRequest.copy.p367') }}
      </p>

      <QuillEditor
        v-model="formEditDescription"
        :placeholder="t('customRequest.copy.p291')"
      />

      <div class="flex w-full flex-col gap-2">
        <p
          class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
        >
          {{ t('customRequest.copy.p368') }}
        </p>
        <p
          class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
        >
          {{ t('customRequest.copy.p369') }}
        </p>
      </div>

      <CprCustomRequestFormBlockPanel>
        <p
          class="w-full text-2xl font-semibold leading-8 text-[#344054] dark:text-[#bdb8af]"
        >
          {{ t('customRequest.copy.p370') }}
        </p>
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek1Price"
          :label="t('customRequest.copy.p293')"
        />
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek2Price"
          :label="t('customRequest.copy.p295')"
        />
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek3Price"
          :label="t('customRequest.copy.p297')"
        />
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek4Price"
          :label="t('customRequest.copy.p299')"
        />
        <template #footer>
          <DashboardPrimaryButton
            theme="cprSettingsAddLink"
            :text="t('customRequest.copy.p300')"
            :left-icon="icons.plusSquare"
            :wrapper-overrides="toastBtnWrappers"
          />
        </template>
      </CprCustomRequestFormBlockPanel>

      <div class="flex w-full flex-col gap-2">
        <p
          class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
        >
          {{ t('customRequest.copy.p371') }}
        </p>
        <p
          class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
        >
          {{ t('customRequest.copy.p372') }}
        </p>
      </div>

      <CprCustomRequestFormBlockPanel>
        <CprCustomRequestOptionRow
          v-for="option in additionalOptions"
          :key="option.id"
          v-model:name="option.name"
          v-model:price="option.price"
        />
        <template #footer>
          <DashboardPrimaryButton
            theme="cprSettingsAddLink"
            :text="t('customRequest.copy.p303')"
            :left-icon="icons.plusSquare"
            :wrapper-overrides="toastBtnWrappers"
          />
        </template>
      </CprCustomRequestFormBlockPanel>

      <div class="flex w-full items-center gap-[26px] pt-4">
        <DashboardPrimaryButton
          theme="cprFormEditCancel"
          :text="t('customRequest.copy.p304')"
          :wrapper-overrides="toastBtnWrappers"
        />
        <DashboardPrimaryButton
          theme="cprFormEditSave"
          :text="t('customRequest.copy.p029')"
          :wrapper-overrides="toastBtnWrappers"
        />
      </div>

      <CprCustomRequestFormPreview
        v-model:flow="previewFlow"
        v-model:description="previewFanDescription"
        v-model:delivery="previewDelivery"
        v-model:video-length="previewVideoLength"
        :intro-text="previewFormIntro"
        :delivery-options="previewDeliveryOptions"
        :video-length-options="previewVideoLengthOptions"
        :options="previewFormOptions"
      />

      <div class="flex w-full max-w-[531px] flex-col gap-4">
        <div class="flex w-full gap-2 rounded bg-[rgba(34,34,34,0.9)] p-4">
          <DashboardPrimaryButton
            theme="cprFormPreviewFlowActive"
            :text="t('customRequest.copy.p309')"
            :left-icon="icons.kinksFormTriangle"
            custom-class="!flex-1"
            :wrapper-overrides="toastBtnWrappers"
          />
          <DashboardPrimaryButton
            theme="cprFormPreviewFlowInactive"
            :text="t('customRequest.copy.p311')"
            :left-icon="icons.filmClipsHeader"
            custom-class="!flex-1"
            :wrapper-overrides="toastBtnWrappers"
          />
        </div>

        <div class="w-full rounded bg-[rgba(34,34,34,0.9)] p-4">
          <DashboardTextInput
            v-model="previewPieceDescription"
            type="textarea"
            text-area-rows="4"
            :placeholder="t('customRequest.copy.p314')"
            :wrapper-class="cprPreviewTextareaWrapper"
            :input-class="cprPreviewTextareaInput"
          />
        </div>

        <div class="w-full rounded bg-[rgba(34,34,34,0.9)] p-4">
          <UnifiedSelect
            v-model="previewPieceDelivery"
            :options="previewDeliveryOptions"
            variant="cprFormPreview"
            name="cpr-preview-delivery-piece"
            :button-class="cprPreviewSelectButton"
          />
        </div>

        <div class="w-full rounded bg-[rgba(34,34,34,0.9)] p-4">
          <UnifiedSelect
            v-model="previewPieceVideoLength"
            :options="previewVideoLengthOptions"
            variant="cprFormPreview"
            name="cpr-preview-video-piece"
            :button-class="cprPreviewSelectButton"
          />
        </div>

        <div
          class="flex w-full flex-col gap-2 rounded bg-[rgba(34,34,34,0.9)] p-4"
        >
          <CheckboxGroup
            v-for="(opt, i) in previewPieceCheckboxOptions"
            :key="opt.id ?? i"
            v-model="opt.checked"
            theme="cprPreviewOption"
          >
            <template #label>
              <span class="flex w-full items-center justify-between gap-2">
                <span class="text-white">{{ opt.label }}</span>
                <span class="text-[#07F468]">{{ opt.price }}</span>
              </span>
            </template>
          </CheckboxGroup>
        </div>
      </div>

      <!-- Blocked user list (Figma 14:183460 / mobile 14:172614) — UI only -->
    </section>
  </div>
  

  <div class='p-4 md:p-8'>
    <BlockUserPopup />
  </div>

  <!-- CPR main orders tables — full width (Figma 14:176079 / 358 / 696 / 962) -->
  <div
    class="flex w-full min-w-0 flex-col gap-10 bg-[#F9FAFB] p-4 md:p-8 dark:bg-[#0C111D]"
  >
    

    <section class="flex w-full min-w-0 flex-col gap-3">
      <h2
        class="text-lg font-semibold text-[#0C111D] dark:text-[#dbd8d3] md:text-xl"
      >
        {{ t('customRequest.copy.p373') }}
      </h2>
      <CprCustomRequestOrdersTable role="model" flow="kinks" />
    </section>

    <section class="flex w-full min-w-0 flex-col gap-3">
      <h2
        class="text-lg font-semibold text-[#0C111D] dark:text-[#dbd8d3] md:text-xl"
      >
        {{ t('customRequest.copy.p374') }}
      </h2>
      <CprCustomRequestOrdersTable role="model" flow="clips" />
    </section>

    <section class="flex w-full min-w-0 flex-col gap-3">
      <h2
        class="text-lg font-semibold text-[#0C111D] dark:text-[#dbd8d3] md:text-xl"
      >
        {{ t('customRequest.copy.p375') }}
      </h2>
      <CprCustomRequestOrdersTable role="fan" flow="kinks" />
    </section>

    <section class="flex w-full min-w-0 flex-col gap-3">
      <h2
        class="text-lg font-semibold text-[#0C111D] dark:text-[#dbd8d3] md:text-xl"
      >
        {{ t('customRequest.copy.p376') }}
      </h2>
      <CprCustomRequestOrdersTable role="fan" flow="clips" />
    </section>
  </div>

  <section
    class="flex w-full flex-col gap-6 bg-[#F9FAFB] px-4 pb-8 md:px-8 dark:bg-[#0C111D]"
  >
    <CprOrderTypeDropdown v-model="cprOrderTypeFilter" />
    <CprOrderStatusTabs v-model="cprOrderStatusTab" />
  </section>


  <section
    class="flex w-full flex-col gap-6 bg-[#F9FAFB] px-4 pb-10 md:px-8 dark:bg-[#0C111D]"
  >
    <div class="flex w-full flex-col flex-wrap items-start gap-8 lg:flex-row">
      <BlockUserFromPopup inline />
      <RequestDeclineOrderConfirmPopup inline />
    </div>
  </section>

  <section class="flex w-full flex-col bg-[#1C1917] px-4 pb-10 md:px-8">
    <CprReportLoggedInPopup inline />
  </section>

  <section
    class="flex w-full flex-col gap-8 bg-[#F9FAFB] px-4 py-8 md:px-8 dark:bg-[#0C111D]"
  >
    <div class="flex w-full max-w-[642px] flex-col gap-6">
      <CprChatMessage
        side="incoming"
        :name="t('customRequest.copy.p321')"
        :time="t('customRequest.copy.p322')"
        subscriber
        :avatar="icons.chatAvatar"
        :texts="[t('customRequest.copy.p612')]"
      />
      <CprChatMessage
        side="outgoing"
        :name="t('customRequest.copy.p323')"
        :time="t('customRequest.copy.p322')"
        :avatar="icons.chatAvatar"
        :texts="[t('customRequest.copy.p613')]"
      />
      <CprChatMessage
        side="incoming"
        :name="t('customRequest.copy.p321')"
        :time="t('customRequest.copy.p322')"
        subscriber
        :avatar="icons.chatAvatar"
        :texts="[
          t('customRequest.copy.p612'),
          t('customRequest.copy.p614'),
        ]"
      />
      <CprChatMessage
        side="outgoing"
        :name="t('customRequest.copy.p323')"
        :time="t('customRequest.copy.p322')"
        :avatar="icons.chatAvatar"
        :texts="[
          t('customRequest.copy.p613'),
          t('customRequest.copy.p615'),
        ]"
      />
    </div>

    <div class="flex w-full max-w-[674px] flex-col gap-4">
      <CprChatComposer :avatar="icons.chatAvatar" />
      <CprChatComposer
        toolbar
        :avatar="icons.chatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraft"
        :avatar="icons.chatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraft"
        accent="orange"
        :avatar="icons.chatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraftLong"
        :avatar="icons.chatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraft"
        :avatar="icons.chatAvatar"
        :attachment="icons.chatAttachment"
      />
    </div>

    <div class="flex w-full max-w-[674px] flex-col gap-4">
      <NotificationCard
        theme="cprOrderAlert"
        variant="warning"
        :description="t('customRequest.copy.p204')"
        :icon="icons.chatMessageAlert"
        :closable="false"
      >
        <template #actions>
          <div class="flex w-full items-end justify-end">
            <DashboardPrimaryButton
              theme="cprStartDisputeChat"
              :text="t('customRequest.copy.p127')"
              :left-icon="icons.messageAlertSquare"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        variant="warning"
        :title="t('customRequest.copy.p324')"
        title-class="font-normal leading-5 text-black [text-shadow:0_0_10px_rgba(0,0,0,0.1)]"
        :icon="icons.chatAlertSquare"
        :closable="true"
      />

      <NotificationCard
        variant="success-teal"
        :title="t('customRequest.copy.p325')"
        title-class="font-normal leading-5 text-black [text-shadow:0_0_10px_rgba(0,0,0,0.1)]"
        :icon="icons.chatShieldTick"
        :closable="true"
      />

      <NotificationCard
        theme="cprOrderAlert"
        variant="success-teal"
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#2ed3b7]">
              <img :src="icons.chatMessageBadge" alt="" class="size-4" />
            </div>
          </div>
        </template>
        <template #title>
          <span class="block min-w-0 pr-8 text-sm font-semibold leading-5 text-[#107569]">
            {{ t('customRequest.copy.p377') }}<br>{{ t('customRequest.copy.p378') }}
          </span>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs leading-[18px] text-[#667085]">{{ t('customRequest.copy.p349') }}</span>
            <DashboardPrimaryButton
              theme="cprToastLinkSuccess"
              :text="t('customRequest.copy.p102')"
              :wrapper-overrides="toastBtnWrappers"
            >
              <template #rightIcon>
                <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>
    </div>

    <div class="flex w-full flex-wrap items-center gap-4">
      <DashboardPrimaryButton
        theme="cprDisputeResolved"
        :text="t('customRequest.copy.p326')"
        :left-icon="icons.chatHandshake"
        :wrapper-overrides="toastBtnWrappers"
      />
      <DashboardPrimaryButton
        theme="cprEscalateSupport"
        :text="t('customRequest.copy.p328')"
        :left-icon="icons.chatHeadphones"
        :wrapper-overrides="toastBtnWrappers"
      />
    </div>

    <CprMarkOrderResolvedPopup />
  </section>

  </div>

</template>

<script setup>
import { useI18n } from 'vue-i18n';
import CprOrderStatusBanner from './CprOrderStatusBanner.vue';
import CprOrderSummaryConversation from './CprOrderSummaryConversation.vue';
import CprIconLabel from './CprIconLabel.vue';
import CprOrderSummaryPricing from './CprOrderSummaryPricing.vue';
import CprOrderPayment from './CprOrderPayment.vue';
import CprOrderTracking from './CprOrderTracking.vue';
import CprOrderTrackingScreenshot from './CprOrderTrackingScreenshot.vue';
import CreateOrderPopup from './CreateOrderPopup.vue';
import WaitForModelPopup from './WaitForModelPopup.vue';
import RefundRequestPopup from './RefundRequestPopup.vue';
import EditRequirementsAndPricePopup from './EditRequirementsAndPricePopup.vue';
import DeclineRequestPopup from './DeclineRequestPopup.vue';
import DeadlineExtendAcceptedPopup from './DeadlineExtendAcceptedPopup.vue';
import DeclineOrderPopup from './DeclineOrderPopup.vue';
import OrderDeclinedPopup from './OrderDeclinedPopup.vue';
import BlockPopup from './BlockPopup.vue';
import BlockCustomRequestResultPopup from './BlockCustomRequestResultPopup.vue';
import BlockOnEverythingConfirmPopup from './BlockOnEverythingConfirmPopup.vue';
import BlockOnEverythingResultPopup from './BlockOnEverythingResultPopup.vue';
import BlockUserPopup from './BlockUserPopup.vue';
import BlockUserFromPopup from './BlockUserFromPopup.vue';
import RequestDeclineOrderConfirmPopup from './RequestDeclineOrderConfirmPopup.vue';
import CprReportLoggedInPopup from './CprReportLoggedInPopup.vue';
import CprCustomRequestOrdersTable from './CprCustomRequestOrdersTable.vue';
import CprOrderTypeDropdown from './CprOrderTypeDropdown.vue';
import CprOrderStatusTabs from './CprOrderStatusTabs.vue';
import CprChatMessage from '@/dev/components/chat/CprChatMessage.vue';
import CprChatComposer from '@/dev/components/chat/CprChatComposer.vue';
import CprMarkOrderResolvedPopup from './CprMarkOrderResolvedPopup.vue';
import FileComplaintPopup from './FileComplaintPopup.vue';
import CprButtonsShowcase from './CprButtonsShowcase.vue';
import CprCustomRequestSettingPanel from './CprCustomRequestSettingPanel.vue';
import CprCustomRequestFormRow from './CprCustomRequestFormRow.vue';
import CprCustomRequestFormBlockPanel from './CprCustomRequestFormBlockPanel.vue';
import CprCustomRequestDeliveryPriceRow from './CprCustomRequestDeliveryPriceRow.vue';
import CprCustomRequestOptionRow from './CprCustomRequestOptionRow.vue';
import CprCustomRequestFormPreview from './CprCustomRequestFormPreview.vue';
import QuillEditor from '@/components/forms/inputs/QuillEditor.vue';
import NotificationCard from '@/components/ui/card/dashboard/NotificationCard.vue';
import CheckboxSwitch from '@/components/forms/checkboxes/CheckboxSwitch.vue';
import { CPR_FLOW_FIELD_ICON_CLASS } from './cprFlowTheme.js';
import {
  CPR_PREVIEW_SELECT_BUTTON,
  CPR_PREVIEW_TEXTAREA_INPUT,
  CPR_PREVIEW_TEXTAREA_WRAPPER,
} from './cprCustomRequestPreviewTheme.js';
import CheckboxGroup from '@/components/forms/checkboxes/CheckboxGroup.vue';


import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import UnifiedSelect from '@/components/ui/dropdowns/select/UnifiedSelect.vue';
import ThumbnailUploader from '@/components/media/uploader/parts/ThumbnailUploader.vue';
import { computed, ref } from 'vue';
import { useCprSrcMap } from './cprAssets.js';

const { t } = useI18n();

const toastBtnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const cprOrderTypeFilter = ref('all');
const cprOrderStatusTab = ref('progress');
const cprChatDraft = ref(t('customRequest.copy.p404'));
const cprChatDraftLong = ref(t('customRequest.copy.p616'));

const creatorMessage = ref(t('customRequest.copy.p617'));
const deliveryOption = ref('4w-25');
const deliveryOptions = [
  { value: '4w-25', label: t('customRequest.copy.p379'), price: t('customRequest.copy.p260') },
  { value: '2w-50', label: t('customRequest.copy.p380'), price: t('customRequest.copy.p381') },
  { value: '1w-100', label: t('customRequest.copy.p382'), price: t('customRequest.copy.p383') },
];
function onDeliveryOptionUpdate(val) {
  deliveryOption.value =
    val && typeof val === 'object' ? (val.value ?? '4w-25') : (val ?? '4w-25');
}

const clipDurationPrice = ref('');
const specialRequestPrice = ref('');
const tShirtPrice = ref('');
const trouserPrice = ref('');
const adjustmentAmount = ref(0);


const cprAddonLeftSpanClass =
  '!pl-3 !pr-0 !py-2 !font-normal !text-base !leading-6 !text-[#475467] dark:!text-[#b1aba0]';
const cprAddonPriceInputClass =
  'w-full max-w-full box-border !pl-3 !pr-0 py-2 text-base text-right text-[#101828] dark:text-[#d6d3cd] border-none bg-transparent outline-none placeholder:text-base placeholder:text-right placeholder:text-[#667085] dark:placeholder:text-[#9e9589] placeholder:font-sans';



const trackingCourier = ref('');
const trackingNumber = ref('');
const trackingDetailMode = ref('manual');

function onTrackingDetailModeUpdate(val) {
  trackingDetailMode.value =
    val && typeof val === 'object' ? (val.value ?? 'manual') : (val ?? 'manual');
}

const icons = useCprSrcMap({
  film: 'film-02.svg',
  filmClipsHeader: 'film-clips-header.svg',
  kinksBadge: 'kinks-badge.svg',
  kinksHeader: 'kinks-header-icon.svg',
  kinksFormTriangle: 'kinks-form-triangle.svg',
  avatar: 'avatar-mango.png',
  avatarMangoes: 'avatar-mangoes.png',
  user: 'user-02.svg',
  file: 'file-02.svg',
  messageDots: 'message-dots-circle.svg',
  calendar: 'calendar.svg',
  mail: 'mail-01.svg',
  markerPin: 'marker-pin-02.svg',
  truck: 'truck-01.svg',
  mark: 'mark.svg',
  copy: 'copy-05.svg',
  edit: 'edit-02.svg',
  edit05: 'edit-05.svg',
  uploadCloud: 'upload-cloud-01.svg',
  uploadCloudStatus: 'upload-cloud.svg',
  clockPlus: 'clock-plus.svg',
  trackingLocation: 'tracking-location.svg',
  helpCircle: 'help-circle.svg',
  monitor: 'monitor-04.svg',
  expand: 'expand-01.svg',
  trackingScreenshot: 'tracking-screenshot-demo.png',
  hourglass: 'hourglass.svg',
  hourglassBadge: 'hourglass-badge.svg',
  hourglassAlert: 'hourglass-alert.svg',
  hourglassCyan: 'hourglass-cyan.svg',
  hourglassWait: 'hourglass-wait.svg',
  faceSad: 'face-sad.svg',
  faceSadAlert: 'face-sad-alert.svg',
  faceHappy: 'face-happy.svg',
  alertTriangle: 'alert-triangle.svg',
  alertHexagon: 'alert-hexagon.svg',
  uploadTick: 'upload-tick.svg',
  uploadCloud01: 'upload-cloud-01.svg',
  eye: 'eye.svg',
  creditCard: 'credit-card-download.svg',
  creditCardUp: 'credit-card-up.svg',
  infoSquare: 'info-square.svg',
  checkBadge: 'check-badge.svg',
  xCloseBadge: 'x-close-badge.svg',
  checkCircle: 'check-circle.svg',
  declineX: 'decline-x.svg',
  acceptCheck: 'accept-check.svg',
  messageAlertSquare: 'message-alert-square.svg',
  messageAlertSquareWhite: 'message-alert-square-white.svg',
  chatMessageAlert: 'chat-message-alert.svg',
  chatAlertSquare: 'chat-alert-square.svg',
  chatShieldTick: 'chat-shield-tick.svg',
  chatMessageBadge: 'chat-message-badge.svg',
  chatHandshake: 'chat-handshake.svg',
  chatHeadphones: 'chat-headphones.svg',
  plusSquare: 'plus-square-blue.svg',
  send: 'send-01.svg',
  chatAvatar: 'chat-avatar.png',
  chatAttachment: 'chat-attachment-preview.png',
});

const trackingDetailOptions = computed(() => [
  {
    value: 'manual',
    label: t('customRequest.copy.p384'),
    description: t('customRequest.copy.p385'),
    icon: icons.value.edit05,
  },
  {
    value: 'screenshot',
    label: t('customRequest.copy.p386'),
    description: t('customRequest.copy.p387'),
    icon: icons.value.uploadCloud,
  },
]);

const allowFanCustomRequestForm = ref(false);

const formEditDescription = ref(t('customRequest.copy.p618'));

const deliveryWeek1Price = ref('30');
const deliveryWeek2Price = ref('20');
const deliveryWeek3Price = ref('10');
const deliveryWeek4Price = ref('0');

const additionalOptions = ref([
  { id: 1, name: t('customRequest.copy.p619'), price: '50' },
  { id: 2, name: t('customRequest.copy.p620'), price: '20' },
  { id: 3, name: t('customRequest.copy.p621'), price: '50' },
]);

const previewFlow = ref('kinks');
const previewFanDescription = ref('');
const previewDelivery = ref('4w-free');
const previewVideoLength = ref('5m-paid');

const previewKinksIntro =
  t('customRequest.copy.p405');
const previewClipsIntro =
  t('customRequest.copy.p406');

const previewDeliveryOptions = [
  {
    value: '4w-free',
    label: t('customRequest.copy.p379'),
    price: t('customRequest.copy.p388'),
  },
];

const previewVideoLengthOptions = [
  {
    value: '5m-paid',
    label: t('customRequest.copy.p389'),
    price: t('customRequest.copy.p390'),
  },
];

const previewKinksFormOptions = ref([
  { id: 'peach', label: t('customRequest.copy.p391'), price: t('customRequest.copy.p392'), checked: true },
  { id: 'orange', label: t('customRequest.copy.p393'), price: t('customRequest.copy.p392'), checked: false },
  { id: 'mango', label: t('customRequest.copy.p394'), price: t('customRequest.copy.p392'), checked: false },
]);

const previewClipsFormOptions = ref([
  { id: 'cosplay', label: t('customRequest.copy.p395'), price: t('customRequest.copy.p392'), checked: true },
  { id: 'socks', label: t('customRequest.copy.p396'), price: t('customRequest.copy.p392'), checked: false },
  { id: 'stockings', label: t('customRequest.copy.p397'), price: t('customRequest.copy.p392'), checked: false },
]);

const previewFormIntro = computed(() =>
  previewFlow.value === 'kinks' ? previewKinksIntro : previewClipsIntro,
);

const previewFormOptions = computed(() =>
  previewFlow.value === 'kinks'
    ? previewKinksFormOptions.value
    : previewClipsFormOptions.value,
);

const cprPreviewTextareaWrapper = CPR_PREVIEW_TEXTAREA_WRAPPER;
const cprPreviewTextareaInput = CPR_PREVIEW_TEXTAREA_INPUT;
const cprPreviewSelectButton = CPR_PREVIEW_SELECT_BUTTON;

const previewPieceDescription = ref('');
const previewPieceDelivery = ref('4w-free');
const previewPieceVideoLength = ref('5m-paid');
const previewPieceCheckboxOptions = ref([
  { id: 'peach', label: t('customRequest.copy.p391'), price: t('customRequest.copy.p392'), checked: true },
  { id: 'orange', label: t('customRequest.copy.p393'), price: t('customRequest.copy.p392'), checked: false },
  { id: 'mango', label: t('customRequest.copy.p394'), price: t('customRequest.copy.p392'), checked: false },
]);


const summaryPricingItems = [
  { label: t('customRequest.copy.p398'), value: t('customRequest.copy.p379'), price: t('customRequest.copy.p260') },
  { label: t('customRequest.copy.p258'), value: t('customRequest.copy.p622'), price: t('customRequest.copy.p399') },
  { label: t('customRequest.copy.p262'), value: t('customRequest.copy.p623'), price: t('customRequest.copy.p400') },
  { label: t('customRequest.copy.p401'), value: t('customRequest.copy.p624'), price: t('customRequest.copy.p402') },
  { label: t('customRequest.copy.p268'), value: t('customRequest.copy.p625'), price: t('customRequest.copy.p403') },
];
</script>

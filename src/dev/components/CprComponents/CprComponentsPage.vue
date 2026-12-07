<template >
    <div class="bg-[#F9FAFB] ">
  <div class="w-[674px] flex min-h-screen flex-col gap-10  p-4 md:p-8 dark:bg-[#0C111D]">
    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">Kinks flow</h2>

      <CprOrderStatusBanner
        flow="kinks"
        title="You have received a new order request from @fan."
        description="Please message @fan to arrive a mutual consent for this order. They will be notified to pay once you agree and confirm this order"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Shipping' },
          { label: 'Shipped' },
        ]"
        :filled-count="1"
      />

      <CprOrderStatusBanner
        flow="kinks"
        title="You have declined this order"
        description="You have declined this custom request from @fan."
        description-extra="reason: Unsuccessful negotiation"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="kinks"
        title="Cancelled"
        description="Your custom order with @creator is cancelled."
        description-extra="Reason: Payment overdue."
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="kinks"
        title="Payment request sent to @fan"
        description="@fan has 7 days to pay for this order."
        :steps="[
          { label: 'Processing' },
          { label: 'Payment', hint: '7 days left to pay' },
          { label: 'Shipping' },
          { label: 'Shipped' },
        ]"
        :filled-count="2"
      />

      <CprOrderStatusBanner
        flow="kinks"
        title="Payment received from @fan."
        description="Please add tracking information by 30 Nov, 2023"
        :show-primary-action="true"
        primary-action-text="Add tracking detail"
        primary-action-icon="/dev/cdn/custom-request/tracking-location.svg"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Shipping', hint: 'Due 30 Nov,2023' },
          { label: 'Shipped' },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="kinks"
        title="Payment received from @fan."
        description="Please add tracking information by 30 Nov, 2023"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Shipping', hint: 'Due 30 Nov,2023' },
          { label: 'Shipped' },
        ]"
        :filled-count="3"
        :active-step="3"
      />
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">Clips flow</h2>

      <CprOrderStatusBanner
        flow="clips"
        title="@creator has received your custom request."
        description="Please message @creator to arrive a mutual consent for this order. You will be notified to pay once @creator agrees and confirms this order."
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="1"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="You have received a new order request from @fan."
        description="Please message @fan to arrive a mutual consent for this order. They will be notified to pay once you agree and confirm this order"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="1"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Pending Payment"
        description="Your custom order with Jenny has been confirmed! @creator will start preparing your custom order when payment is made."
        :steps="[
          { label: 'Processing' },
          { label: 'Payment', hint: '7 days left to pay' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="2"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Payment request sent to @fan"
        description="@fan has 7 days to pay for this order."
        :steps="[
          { label: 'Processing' },
          { label: 'Payment', hint: '7 days left to pay' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="2"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Payment received from @fan."
        description="Please upload clip before Dec 1, 2023."
        :show-primary-action="true"
        primary-action-text="UPLOAD CLIP"
        primary-action-icon="/dev/cdn/custom-request/upload-cloud.svg"
        :show-secondary-action="true"
        secondary-action-text="Extend Deadline"
        secondary-action-icon="/dev/cdn/custom-request/clock-plus.svg"
        secondary-action-theme="cprStatusInverse"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload', hint: '4 weeks remaining' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Pending upload"
        :show-primary-action="true"
        primary-action-text="UPLOAD CLIP"
        primary-action-icon="/dev/cdn/custom-request/upload-cloud.svg"
        :show-secondary-action="true"
        secondary-action-text="Extend Deadline"
        secondary-action-icon="/dev/cdn/custom-request/clock-plus.svg"
        secondary-action-theme="cprStatusBeside"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload', hint: '4 weeks remaining' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Payment received from @fan."
        description="Please upload clip before Dec 1, 2023."
        :show-primary-action="true"
        primary-action-text="UPLOAD CLIP"
        primary-action-icon="/dev/cdn/custom-request/upload-cloud.svg"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload', hint: 'Due 30 Nov, 2023' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="3"
        :active-step="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Payment received from @fan."
        description="Please upload clip before Dec 1, 2023."
        :show-primary-action="true"
        primary-action-text="UPLOAD CLIP"
        primary-action-icon="/dev/cdn/custom-request/upload-cloud.svg"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload', hint: 'Due Dec 24, 2023' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="3"
        :active-step="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="@jenny is preparing your order"
        description="We have receive your payment and your order is on the way!"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload', hint: 'Due 30 Nov, 2023' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="3"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Your clip is currently under review."
        description="Once it’s approved, your clip wil be released to @fan."
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="4"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Your custom clip is on the way!"
        description="@Creator has uploaded your clip and is undergoing review at the moment. You will receive the clip once it’s approved,"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="4"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Order Complete"
        description="Your custom clip is sent to @fan."
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="5"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Your custom clip is available!"
        description="Things are about to get hot-enjoy your new content!"
        :steps="[
          { label: 'Processing' },
          { label: 'Payment' },
          { label: 'Pending Upload' },
          { label: 'Reviewing' },
          { label: 'Complete' },
        ]"
        :filled-count="5"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Your order has been declined"
        description="Unfortunately, @Jenny has declined your custom order request."
        description-extra="reason: Unable to meet delivery request"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="Cancelled"
        description="Your custom order with @creator is cancelled."
        description-extra="Reason: Payment overdue."
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="This order is cancelled."
        description="You will be notified once refund is complete."
        description-extra="Reason: Order not fulfilled on time."
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="You have declined this order"
        description="You have declined this custom request from @fan."
        description-extra="reason: Unsuccessful negotiation"
        :show-steps="false"
      />

      <CprOrderStatusBanner
        flow="clips"
        title="@Fan has cancelled the order and request a refund."
        description="Reason: Order not fulfilled on time."
        :show-steps="false"
      />
    </section>

    <!-- CPR toasts / warning / success cards (NotificationCard) -->
    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
        Clips — toasts &amp; cards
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
                <span class="font-semibold">Clips</span>
                <span>#123456</span>
              </div>
              <p>Received on 22 Jan 2024</p>
            </div>
          </template>
        </NotificationCard>
        <NotificationCard
          theme="cprOrderAlert"
          variant="warning"
          title="You didn’t take any action to @jenny’s delay custom order."
          description="We haven’t received any refund request from you in the past week after the due date. If @creator fails to upload the clip within the next 7 days, we will cancel this order and initiate a refund to you."
          :icon="icons.hourglassAlert"
          :closable="false"
        >
          <template #actions>
            <p class="w-full pt-1 pb-1 text-right text-xs text-[#BC1B06]">7 days to complete order</p>
          </template>
        </NotificationCard>
      </div>

      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        title="You confimed to wait for @jenny’s order."
        description="If @jenny doesn’t upload clip within the next 7 days, we will cancel this order and initiate a refund. We encourage you to communicate with @creator and resolve this delay AS SOON AS POSSIBLE."
        :icon="icons.hourglassCyan"
        :closable="false"
      >
        <template #actions>
          <p class="w-full pt-1 pb-1 text-right text-xs text-[#0E7090]">7 days to complete order</p>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        title="You have received a new custom request from @Mango"
        description="Check out @Mangoes’s request and response to their order."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              text="Detail"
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
        title="Your custom request order #12345 is due in 1 week."
        description="please upload your media as soon as it’s ready."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="Your custom request order #12345 will be due in 3 days."
        description="If you fail to upload the media on time, your fan may cancel the order at their discretion."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="Your custom request order #12345 will be due in 2 days."
        description="If you fail to upload the media on time, your fan may cancel the order at their discretion."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="Your custom request order #12345 is due Today."
        description="If you fail to upload the media on time, your fan may cancel the order at their discretion."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="You didn’t fulfil your custom request order #123456."
        description="We have suspended payout for this order."
        :icon="icons.faceSad"
        :badge-icon="icons.alertTriangle"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              text="View Details"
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
        title="You did not fulfil your order within agreed deadline."
        description="You can still upload the clip, but please be aware that @fan may cancel the order at their discretion which will lead to refund and the clip will remain at your account. The clip will only be released if @fan accepts the delay. Please communicate with @fan to resolve this delay."
        :icon="icons.faceSad"
        :closable="false"
      />

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        title="@Jenny didn’t upload your custom clip on time."
        description="You might consider giving it more time and choose Wait or consider cancelling this order and choose Refund."
        :icon="icons.faceSad"
        :closable="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#BC1B06]">7 days left to respond</p>
            <DashboardPrimaryButton
              theme="cprToastWait"
              text="Wait for @model"
              :left-icon="icons.hourglassWait"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastRefund"
              text="Refund order"
              :left-icon="icons.creditCard"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        title="@Jenny uploaded your custom clip on 15 Dec, 2023"
        description="Because @jenny did not upload the clip on time, you can choose to accept the clip or make a refund."
        :closable="false"
        :show-icon="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#BC1B06]">7 days left to respond</p>
            <DashboardPrimaryButton
              theme="cprToastAcceptClip"
              text="Accept Clip"
              :left-icon="icons.checkCircle"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastRefund"
              text="Refund order"
              :left-icon="icons.creditCard"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        title="@Mango has extended the deadline of the order."
        description="Please upload your clip for review before Dec 24,2023."
        :icon="icons.hourglassCyan"
        :badge-icon="icons.infoSquare"
        :closable="false"
      />

      <!-- Successfully upload media (Figma 14:179768) -->
      <NotificationCard
        theme="cprOrderInline"
        variant="success-teal"
        title="Successfully upload media!"
        :icon="icons.uploadTick"
        :closable="false"
      >
        <template #actions>
          <DashboardPrimaryButton
            theme="cprToastViewSource"
            text="View source file"
            :left-icon="icons.eye"
            :wrapper-overrides="toastBtnWrappers"
          />
        </template>
      </NotificationCard>

      <!-- Deadline extend request sent (Figma 14:179946) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        title="Deadline extend request sent to @mango."
        description="If Accepted, the order's delivery time will be automatically adjusted. If Declined, please adhere to the original delivery time when uploading the clip, or you may opt to decline the order."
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
        title="@jenny has request to extend the deadline for order #123456"
        description="You can choose to accept or decline this request."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="Take action"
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
        description="If you are not satisfied with the order you receive from @Jenny, you can start a dispute chat here. Our Fansocial representative will step in when necessary until we have reached a resolution."
        :closable="false"
        :show-icon="false"
      >
        <template #actions>
          <div class="flex w-full items-end justify-end pt-2">
            <DashboardPrimaryButton
              theme="cprStartDisputeChat"
              text="Start Dispute Chat"
              :left-icon="icons.messageAlertSquare"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="alert"
        title="@jenny has requested to extend the deadline to 30 Dec,2023."
        description="If you accept this request, the order's delivery time will be automatically adjusted and no refund will be made for the delivery fee previously charged. If you decline this request, @Jenny will have to adhere to the original delivery time but may opt to decline the order."
        :closable="false"
        :show-icon="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#BC1B06]">7 days left to respond</p>
            <DashboardPrimaryButton
              theme="cprToastRefund"
              text="Decline"
              :left-icon="icons.declineX"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastAcceptDeadline"
              text="Accept new deadline"
              :left-icon="icons.acceptCheck"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        theme="cprOrderAlert"
        variant="success-teal"
        title="@fan has accepted your deadline extension request for custom order #123456."
        description="You new deadline is 30 Dec, 2023."
        :closable="true"
      >
        <template #icon>
          <div class="relative size-10 shrink-0">
            <img :src="icons.avatar" alt="" class="size-10 rounded-full object-cover" />
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#2ED3B7]">
              <img :src="icons.checkBadge" alt="" class="size-4 brightness-0 invert" />
            </div>
          </div>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkSuccess"
              text="View Detail"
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
        title="@fan has declined your deadline extension request for custom order #123456."
        description="please adhere to the original delivery time , or you may opt to decline the order."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              text="View Detail"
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
        Kinks — toasts &amp; cards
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
                <span class="font-semibold">Kinks</span>
                <span>#123456</span>
              </div>
              <p>Received on 22 Jan 2024</p>
            </div>
          </template>
        </NotificationCard>
        <NotificationCard
          theme="cprOrderAlert"
          variant="warning"
          title="You didn’t take any action to @jenny’s delay custom order."
          description="We haven’t received any refund request from you in the past week after the due date. If @creator fails to provide tracking details within the next 7 days, we will cancel this order and initiate a refund to you."
          :icon="icons.hourglassAlert"
          :closable="false"
        >
          <template #actions>
            <p class="w-full pt-1 pb-1 text-right text-xs text-[#BC1B06]">7 days to complete order</p>
          </template>
        </NotificationCard>
      </div>

      <NotificationCard
        theme="cprOrderAlert"
        variant="warning"
        title="You confimed to wait for @jenny’s order."
        description="If @jenny doesn’t add tracking details within the next 14 days, we will cancel this order and initiate a refund. We encourage you to communicate with @creator and resolve this delay AS SOON AS POSSIBLE."
        :icon="icons.hourglassAlert"
        :closable="false"
      >
        <template #actions>
          <p class="w-full pt-1 pb-1 text-right text-xs text-[#BC1B06]">14 days to complete order</p>
        </template>
      </NotificationCard>

      <!-- Kinks confirmed / pay now toast (Figma 14:181114) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="notice"
        title="Your custom order with Jenny has been confirmed!"
        description="You have 7days to make your payment. @Jenny will start preparing your custom order when payment is made!"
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              text="Pay Now"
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
        title="@Fan has paid for custom request order #12345."
        description="You have 4 weeks to ship your order."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              text="View Details"
              :wrapper-overrides="toastBtnWrappers"
            >
            <template #rightIcon>
              <svg class="size-4 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.66667 11.3333L11.3333 4.66667M11.3333 11.3333V4.66667H4.66667" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </template>
            </DashboardPrimaryButton>
          </div>
        </template>
      </NotificationCard>

      <!-- Kinks approved toast (Figma 14:181738) -->
      <NotificationCard
        theme="cprOrderAlert"
        variant="success-teal"
        title="Your clip for custom request order #12345 has been approved!"
        :icon="icons.faceHappy"
        :badge-icon="icons.infoSquare"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkSuccess"
              text="View Details"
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
        title="@Creator failed to complete your custom order #123456 on time."
        description="You can opt to wait or request a refund in 7 days."
        :icon="icons.faceSadAlert"
        :badge-icon="icons.alertHexagon"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="Take Action"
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
        title="You didn’t take any action to @jenny’s delay custom order #123456."
        description="If @creator fails to provide tracking details within the next 7 days, we will cancel this order and initiate a refund to you."
        :icon="icons.faceSadAlert"
        :badge-icon="icons.alertHexagon"
        :closable="true"
        left-border-class="bg-[#FDB022] z-[1]"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Detail"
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
        title="@Creator failed to complete your custom order #123456 on time."
        description="Today is the final day you can opt to wait or request a refund."
        :icon="icons.faceSad"
        :badge-icon="icons.alertTriangle"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              text="Take Action"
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
        variant="notice"
        title="You have received a new custom request from @Mango"
        description="Check out @Mangoes’s request and response to their order."
        :closable="false"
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkNotice"
              text="Detail"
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
        title="Your custom request order #12345 is due in 1 week."
        description="please add tracking detail as soon as it’s ready."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="Your custom request order #12345 will be due in 3 days."
        description="If you fail to add tracking detail on time, your fan may cancel the order at their discretion."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="Your custom request order #12345 will be due in 2 days."
        description="If you fail to add tracking detail on time, your fan may cancel the order at their discretion."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="Your custom request order #12345 is due Today."
        description="If you fail to add tracking detail on time, your fan may cancel the order at their discretion."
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
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkAlert"
              text="View Details"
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
        title="Your didn’t fulfil your custom request order #123456."
        description="We have suspended payout for this order. Please communicate with @fan to address the delay and find a resolution. @fan may choose to cancel the order and request a refund."
        :icon="icons.faceSad"
        :badge-icon="icons.alertTriangle"
        :closable="true"
      >
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkError"
              text="View Details"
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
        title="You did not fulfil your order within agreed deadline."
        description="Please communicate with @fan to address this delay. @fan has 7 days to decide whether they wish to wait for your order or make a refund. To protect the interest for both parties, you are not able to upload tracking details during this period of time."
        :icon="icons.faceSad"
        :closable="false"
      />

      <NotificationCard
        theme="cprOrderAlert"
        variant="error"
        title="@Jenny didn’t ship your order on time."
        description="You might consider giving it more time and choose Wait or consider cancelling this order and choose Refund."
        :icon="icons.faceSad"
        :closable="false"
      >
        <template #actions>
          <div class="flex w-full flex-wrap items-center justify-end gap-2">
            <p class="mr-auto text-xs text-[#BC1B06]">7 days left to respond</p>
            <DashboardPrimaryButton
              theme="cprToastWait"
              text="Wait for @model"
              :left-icon="icons.hourglassWait"
              :wrapper-overrides="toastBtnWrappers"
            />
            <DashboardPrimaryButton
              theme="cprToastRefund"
              text="Refund order"
              :left-icon="icons.creditCard"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
        Order Summary
      </h2>

      <!-- Clips flow — blue icons, From + Message from Fan (Figma 14:178919) -->
      <CprOrderSummaryConversation
        flow="clips"
        :avatar="icons.avatarMangoes"
        name="@Mangoes"
        email="email@email.com"
        :user-icon="icons.user"
        :file-icon="icons.file"
        :chat-icon="icons.messageDots"
        :chat-btn-wrappers="toastBtnWrappers"
        message="Here is some order notes Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur quis tortor at sem luctus blandit ac ac tortor. Vivamus lobortis."
      />

      <!-- Kinks flow — coral icons, To + request card + Message to creator (Figma 14:181564) -->
      <CprOrderSummaryConversation
        flow="kinks"
        :avatar="icons.avatar"
        name="Princess Carrot Pop"
        email="email@email.com"
        verified
        :user-icon="icons.user"
        :file-icon="icons.file"
        :chat-icon="icons.messageDots"
        :chat-btn-wrappers="toastBtnWrappers"
        request-title="I want a pair of white socks please"
        request-description="Here is the description of how I want my socks to look like Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        message="Here is some order notes Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur quis tortor at sem luctus blandit ac ac tortor. Vivamus lobortis."
      />

      <!-- Pricing + confirm CTA (Figma 14:181020) -->
      <CprOrderSummaryPricing
        :items="summaryPricingItems"
        adjustment="-USD$ 5"
        total="USD$ 337.9"
        :show-confirm-button="true"
      />

      <!-- Pricing without confirm (pending payment) -->
      <CprOrderSummaryPricing
        :items="summaryPricingItems"
        adjustment="-USD$ 5"
        total="USD$ 337.9"
        :show-confirm-button="false"
      />

      <!-- Payment (Figma 14:181447) — reuses CprIconLabel -->
      <CprOrderPayment>
        <template #primary>
          <CprIconLabel :icon="icons.calendar" label="Payment date">
            <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">01-03-2025</p>
          </CprIconLabel>
        </template>
        <template #secondary>
          <CprIconLabel :icon="icons.mail" label="Email">
            <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">mangoes@gmail.com</p>
          </CprIconLabel>
        </template>
        <CprIconLabel :icon="icons.markerPin" label="Shipping Address">
          <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">
            10/F Block5, Fook Yip Bldg<br />
            Kwai Chung, Hong Kong
          </p>
        </CprIconLabel>
      </CprOrderPayment>

      <!-- Tracking information (Figma 14:181761) — reuses CprIconLabel -->
      <CprOrderTracking>
        <template #primary>
          <CprIconLabel :icon="icons.truck" label="Courier">
            <a
              href="#"
              class="text-sm leading-5 text-black underline dark:text-[#e8e6e3]"
            >DHL</a>
          </CprIconLabel>
        </template>
        <template #secondary>
          <CprIconLabel :icon="icons.mark" label="Tracking number/ID">
            <div class="flex items-center gap-2">
              <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">HG65TY782401</p>
              <button
                type="button"
                class="inline-flex size-4 shrink-0 items-center justify-center border-0 bg-transparent p-0"
                aria-label="Copy tracking number"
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

      <div class="mt-8 flex w-full flex-col gap-12 border-t border-[#EAECF0] pt-8 dark:border-[#3d4749]">
        <h2 class="text-xl font-bold text-black dark:text-[#e8e6e3]">
          Forms &amp; popups (dev)
        </h2>

        <!-- Message to @creator textarea (Figma 14:180839) -->
        <div class="flex w-full flex-col gap-4 p-4">
          <DashboardTextInput
            v-model="creatorMessage"
            label-text="Message to @creator"
            show-label
            type="textarea"
            text-area-rows="5"
            placeholder="Enter message..."
            wrapper-class="!items-start !h-auto !py-2 !bg-white dark:!bg-[#181a1b]"
          />

          <!-- Delivery Options select (Figma 14:180840) -->
          <div class="flex w-full flex-col gap-1.5">
            <label class="text-sm font-medium leading-5 text-[#667085] dark:text-[#9e9589]">
              Delivery Options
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
            label-text="Clip duration"
            show-label
            left-span
            left-span-text="25 minutes"
            :left-span-class="cprAddonLeftSpanClass"
            placeholder="$25"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />
          <DashboardTextInput
            v-model="specialRequestPrice"
            label-text="Special request"
            show-label
            left-span
            left-span-text="Exclusivity"
            :left-span-class="cprAddonLeftSpanClass"
            placeholder="$25"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />
          <DashboardTextInput
            v-model="tShirtPrice"
            label-text="T shirt"
            show-label
            left-span
            left-span-text="Medium"
            :left-span-class="cprAddonLeftSpanClass"
            placeholder="$25"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />
          <DashboardTextInput
            v-model="trouserPrice"
            label-text="Trouser"
            show-label
            left-span
            left-span-text="Extra Large"
            :left-span-class="cprAddonLeftSpanClass"
            placeholder="$25"
            :input-class="cprAddonPriceInputClass"
            wrapper-class="!gap-0 !pl-0 !pr-3"
          />

          <!-- Adjustment number + steppers (Figma 14:180855) -->
          <DashboardTextInput
            v-model="adjustmentAmount"
            label-text="Adjustment"
            show-label
            type="number"
            :show-controls="true"
            :number-step="1"
            :number-min="0"
            left-span
            left-span-text="$"
            left-span-class="!font-normal !text-base !leading-6 !text-[#475467] dark:!text-[#b1aba0]"
            placeholder="0.00"
          />
        </div>

        <div class="flex w-full flex-col gap-10">
          <!-- Create order popup UI only (Figma 14:181061) — no open wiring yet -->
          <CreateOrderPopup
            :items="summaryPricingItems"
            adjustment="-USD$ 5"
            total="USD$ 337.9"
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
              label-text="Courier"
              show-label
              placeholder="Enter Courier Name"
              show-tooltip
              tooltip-text="Enter Courier Name"
              tooltip-placement="top"
              :tooltip-icon="icons.helpCircle"
            />
            <DashboardTextInput
              v-model="trackingNumber"
              label-text="Tracking number/ID"
              show-label
              placeholder="Tracking Number/ID"
              show-tooltip
              tooltip-text="Enter Tracking Number/ID"
              tooltip-placement="top"
              :tooltip-icon="icons.helpCircle"
            />
          </div>

          <ThumbnailUploader
            v-else
            title="Select Image"
            subtitle="or drag and drop single image here"
            file-info="JPEG AND PNG. (Max size: 800x400px)"
            accept="image/png, image/jpeg"
            :use-media-store="false"
            :show-selected-name="false"
            icon-variant="badge"
            full-area-click
            wrapper-class="cursor-pointer border-2 border-transparent bg-[rgba(0,0,0,0.05)] rounded-xl px-6 py-4 w-full flex flex-col items-center justify-center hover:border-[#0c111d] hover:bg-[rgba(0,0,0,0.10)] group relative dark:bg-[#181a1b]/5 dark:hover:border-[#857c6d] dark:hover:bg-[rgba(0,0,0,0.05)]"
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
        Custom request settings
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
            Let your fans send you custom request form
          </p>
          <p
            class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
          >
            Your fans will be able to submit custom order form through your
            Merch tab.
          </p>
        </div>
      </CprCustomRequestSettingPanel>

      <!-- Your forms (Figma 14:175326) -->
      <CprCustomRequestSettingPanel layout="stack">
        <p
          class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
        >
          Your forms
        </p>
        <CprCustomRequestFormRow
          title="Kinks - Physical Product"
          :icon="`${cdn}/kinks-form-triangle.svg`"
          thumbnail-class="bg-[#FEE8D6]"
        />
        <CprCustomRequestFormRow
          title="Clips - Videos"
          :icon="icons.film"
          thumbnail-class="bg-[rgba(197,255,241,0.9)]"
          :icon-class="CPR_FLOW_FIELD_ICON_CLASS.clips"
        />
      </CprCustomRequestSettingPanel>

      <!-- Edit form — Kinks (Figma 14:175352+) -->
      <p
        class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
      >
        Edit Forms - Kinks
      </p>

      <QuillEditor
        v-model="formEditDescription"
        placeholder="Description..."
      />

      <div class="flex w-full flex-col gap-2">
        <p
          class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
        >
          Requirements
        </p>
        <p
          class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
        >
          Requirements will be displayed as dropdown list in your request form,
          you can set different price for different dropdown options being
          selected.
        </p>
      </div>

      <CprCustomRequestFormBlockPanel>
        <p
          class="w-full text-2xl font-semibold leading-8 text-[#344054] dark:text-[#bdb8af]"
        >
          Delivery time
        </p>
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek1Price"
          label="1 Week"
        />
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek2Price"
          label="2 Week"
        />
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek3Price"
          label="3 Week"
        />
        <CprCustomRequestDeliveryPriceRow
          v-model="deliveryWeek4Price"
          label="4 Week"
        />
        <template #footer>
          <DashboardPrimaryButton
            theme="cprSettingsAddLink"
            text="ADD OPTIONS"
            :left-icon="icons.plusSquare"
            :wrapper-overrides="toastBtnWrappers"
          />
        </template>
      </CprCustomRequestFormBlockPanel>

      <div class="flex w-full flex-col gap-2">
        <p
          class="text-2xl font-semibold leading-8 text-[#667085] dark:text-[#9e9589]"
        >
          Additional Request
        </p>
        <p
          class="text-base font-normal leading-6 text-[#344054] dark:text-[#bdb8af]"
        >
          You can add special request and charge your fan extra fee when they
          choose these options.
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
            text="ADD NEW"
            :left-icon="icons.plusSquare"
            :wrapper-overrides="toastBtnWrappers"
          />
        </template>
      </CprCustomRequestFormBlockPanel>

      <div class="flex w-full items-center gap-[26px] pt-4">
        <DashboardPrimaryButton
          theme="cprFormEditCancel"
          text="CANCEL"
          :wrapper-overrides="toastBtnWrappers"
        />
        <DashboardPrimaryButton
          theme="cprFormEditSave"
          text="SAVE"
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
            text="KINKS"
            :left-icon="`${cdn}/kinks-form-triangle.svg`"
            custom-class="!flex-1"
            :wrapper-overrides="toastBtnWrappers"
          />
          <DashboardPrimaryButton
            theme="cprFormPreviewFlowInactive"
            text="CLIPS"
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
            placeholder="Describe to me your wildest fantasy..."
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
        Model — Kinks orders
      </h2>
      <CprCustomRequestOrdersTable role="model" flow="kinks" />
    </section>

    <section class="flex w-full min-w-0 flex-col gap-3">
      <h2
        class="text-lg font-semibold text-[#0C111D] dark:text-[#dbd8d3] md:text-xl"
      >
        Model — Clips orders
      </h2>
      <CprCustomRequestOrdersTable role="model" flow="clips" />
    </section>

    <section class="flex w-full min-w-0 flex-col gap-3">
      <h2
        class="text-lg font-semibold text-[#0C111D] dark:text-[#dbd8d3] md:text-xl"
      >
        Fan — Kinks orders
      </h2>
      <CprCustomRequestOrdersTable role="fan" flow="kinks" />
    </section>

    <section class="flex w-full min-w-0 flex-col gap-3">
      <h2
        class="text-lg font-semibold text-[#0C111D] dark:text-[#dbd8d3] md:text-xl"
      >
        Fan — Clips orders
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
      <BlockUserFromPopup />
      <RequestDeclineOrderConfirmPopup />
    </div>
  </section>

  <section class="flex w-full flex-col bg-[#1c1917] px-4 pb-10 md:px-8">
    <CprReportLoggedInPopup />
  </section>

  <section
    class="flex w-full flex-col gap-8 bg-[#F9FAFB] px-4 py-8 md:px-8 dark:bg-[#0C111D]"
  >
    <div class="flex w-full max-w-[642px] flex-col gap-6">
      <CprChatMessage
        side="incoming"
        name="Mangoes"
        time="2:30pm"
        subscriber
        :avatar="cprChatAvatar"
        :texts="['Hi I want to change my delivery options from 1 week to 4 weeks']"
      />
      <CprChatMessage
        side="outgoing"
        name="You"
        time="2:30pm"
        :avatar="cprChatAvatar"
        :texts="['sure']"
      />
      <CprChatMessage
        side="incoming"
        name="Mangoes"
        time="2:30pm"
        subscriber
        :avatar="cprChatAvatar"
        :texts="[
          'Hi I want to change my delivery options from 1 week to 4 weeks',
          'How do i do that',
        ]"
      />
      <CprChatMessage
        side="outgoing"
        name="You"
        time="2:30pm"
        :avatar="cprChatAvatar"
        :texts="[
          'sure',
          'You can adjust the delivery time on your end and i will confirm your order.',
        ]"
      />
    </div>

    <div class="flex w-full max-w-[674px] flex-col gap-4">
      <CprChatComposer :avatar="cprChatAvatar" />
      <CprChatComposer
        toolbar
        :avatar="cprChatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraft"
        :avatar="cprChatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraft"
        accent="orange"
        :avatar="cprChatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraftLong"
        :avatar="cprChatAvatar"
      />
      <CprChatComposer
        v-model="cprChatDraft"
        :avatar="cprChatAvatar"
        :attachment="cprChatAttachment"
      />
    </div>

    <div class="flex w-full max-w-[674px] flex-col gap-4">
      <NotificationCard
        theme="cprOrderAlert"
        variant="warning"
        description="If you are not satisfied with the order you receive from @Jenny, you can start a dispute chat here. Our Fansocial representative will step in when necessary until we have reached a resolution."
        :icon="icons.chatMessageAlert"
        :closable="false"
      >
        <template #actions>
          <div class="flex w-full items-end justify-end">
            <DashboardPrimaryButton
              theme="cprStartDisputeChat"
              text="Start Dispute Chat"
              :left-icon="icons.messageAlertSquare"
              :wrapper-overrides="toastBtnWrappers"
            />
          </div>
        </template>
      </NotificationCard>

      <NotificationCard
        variant="warning"
        title="Please do not use this chat as private messaging with creator."
        title-class="font-normal leading-5 text-black [text-shadow:0_0_10px_rgba(0,0,0,0.1)]"
        :icon="icons.chatAlertSquare"
        :closable="true"
      />

      <NotificationCard
        variant="success-teal"
        title="You have marked this order as ‘Resolved’on 8 Oct, 2024."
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
            <div class="absolute -bottom-2.5 -right-2.5 flex size-[22px] items-center justify-center rounded-lg bg-[#2ED3B7]">
              <img :src="icons.chatMessageBadge" alt="" class="size-4" />
            </div>
          </div>
        </template>
        <template #title>
          <span class="block min-w-0 pr-8 text-sm font-semibold leading-5 text-[#107569]">
            @Mangoes has marked the dispute for custom request order #123456<br>resolved.
          </span>
        </template>
        <template #actions>
          <div class="flex w-full items-end justify-between pt-2">
            <span class="text-xs leading-[18px] text-[#667085]">Just now</span>
            <DashboardPrimaryButton
              theme="cprToastLinkSuccess"
              text="View Detail"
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
        text="Our dispute has been resolved"
        :left-icon="icons.chatHandshake"
        :wrapper-overrides="toastBtnWrappers"
      />
      <DashboardPrimaryButton
        theme="cprEscalateSupport"
        text="Escalate to Support"
        :left-icon="icons.chatHeadphones"
        :wrapper-overrides="toastBtnWrappers"
      />
    </div>

    <CprMarkOrderResolvedPopup />
  </section>

  </div>

</template>

<script setup>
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

const toastBtnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const cdn = '/dev/cdn/custom-request';

const cprOrderTypeFilter = ref('all');
const cprOrderStatusTab = ref('progress');
const cprChatAvatar = '/dev/cdn/custom-request/chat-avatar.png';
const cprChatAttachment = '/dev/cdn/custom-request/chat-attachment-preview.png';
const cprChatDraft = ref('This is a reply that I am rafting and I am about to send it out now...!!');
const cprChatDraftLong = ref(
  'This is a reply that I am rafting and I am about to send it out now...!!This is a reply that I am rafting and I am about to send it out now...!!This is a reply that I am rafting and I am about to send it out now...!!',
);

const creatorMessage = ref(
  'Here is the description of how I want my socks to look like Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
);
const deliveryOption = ref('4w-25');
const deliveryOptions = [
  { value: '4w-25', label: '4 weeks', price: '$25' },
  { value: '2w-50', label: '2 weeks', price: '$50' },
  { value: '1w-100', label: '1 week', price: '$100' },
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

const trackingDetailOptions = [
  {
    value: 'manual',
    label: 'Manual enter tracking details',
    description: 'We will share these information to @fan',
    icon: `${cdn}/edit-05.svg`,
  },
  {
    value: 'screenshot',
    label: 'Upload screenshot',
    description: 'We will share this screenshot to @fan',
    icon: `${cdn}/upload-cloud-01.svg`,
  },
];

function onTrackingDetailModeUpdate(val) {
  trackingDetailMode.value =
    val && typeof val === 'object' ? (val.value ?? 'manual') : (val ?? 'manual');
}

const icons = {
  film: `${cdn}/film-02.svg`,
  filmClipsHeader: `${cdn}/film-clips-header.svg`,
  kinksBadge: `${cdn}/kinks-badge.svg`,
  kinksHeader: `${cdn}/kinks-header-icon.svg`,
  avatar: `${cdn}/avatar-mango.png`,
  avatarMangoes: `${cdn}/avatar-mangoes.png`,
  user: `${cdn}/user-02.svg`,
  file: `${cdn}/file-02.svg`,
  messageDots: `${cdn}/message-dots-circle.svg`,
  calendar: `${cdn}/calendar.svg`,
  mail: `${cdn}/mail-01.svg`,
  markerPin: `${cdn}/marker-pin-02.svg`,
  truck: `${cdn}/truck-01.svg`,
  mark: `${cdn}/mark.svg`,
  copy: `${cdn}/copy-05.svg`,
  edit: `${cdn}/edit-02.svg`,
  edit05: `${cdn}/edit-05.svg`,
  uploadCloud: `${cdn}/upload-cloud-01.svg`,
  helpCircle: `${cdn}/help-circle.svg`,
  monitor: `${cdn}/monitor-04.svg`,
  expand: `${cdn}/expand-01.svg`,
  trackingScreenshot: `${cdn}/tracking-screenshot-demo.png`,


  hourglass: `${cdn}/hourglass.svg`,
  hourglassBadge: `${cdn}/hourglass-badge.svg`,
  hourglassAlert: `${cdn}/hourglass-alert.svg`,
  hourglassCyan: `${cdn}/hourglass-cyan.svg`,
  hourglassWait: `${cdn}/hourglass-wait.svg`,
  faceSad: `${cdn}/face-sad.svg`,
  faceSadAlert: `${cdn}/face-sad-alert.svg`,
  faceHappy: `${cdn}/face-happy.svg`,
  alertTriangle: `${cdn}/alert-triangle.svg`,
  alertHexagon: `${cdn}/alert-hexagon.svg`,
  uploadTick: `${cdn}/upload-tick.svg`,
  eye: `${cdn}/eye.svg`,
  creditCard: `${cdn}/credit-card-download.svg`,
  creditCardUp: `${cdn}/credit-card-up.svg`,
  infoSquare: `${cdn}/info-square.svg`,
  checkBadge: `${cdn}/check-badge.svg`,
  xCloseBadge: `${cdn}/x-close-badge.svg`,
  checkCircle: `${cdn}/check-circle.svg`,
  declineX: `${cdn}/decline-x.svg`,
  acceptCheck: `${cdn}/accept-check.svg`,
  messageAlertSquare: `${cdn}/message-alert-square.svg`,
  messageAlertSquareWhite: `${cdn}/message-alert-square-white.svg`,
  chatMessageAlert: `${cdn}/chat-message-alert.svg`,
  chatAlertSquare: `${cdn}/chat-alert-square.svg`,
  chatShieldTick: `${cdn}/chat-shield-tick.svg`,
  chatMessageBadge: `${cdn}/chat-message-badge.svg`,
  chatHandshake: `${cdn}/chat-handshake.svg`,
  chatHeadphones: `${cdn}/chat-headphones.svg`,
  plusSquare: `${cdn}/plus-square-blue.svg`,
  send: `${cdn}/send-01.svg`,
};

const allowFanCustomRequestForm = ref(false);

const formEditDescription = ref(
  '<p>I sold fresh produce from my garden! Here is my seasonal collections:</p><p>peachs/mangoes/orange</p>',
);

const deliveryWeek1Price = ref('30');
const deliveryWeek2Price = ref('20');
const deliveryWeek3Price = ref('10');
const deliveryWeek4Price = ref('0');

const additionalOptions = ref([
  { id: 1, name: 'Peach 6pc', price: '50' },
  { id: 2, name: 'Orange 6pc', price: '20' },
  { id: 3, name: 'Mangoes 6pc', price: '50' },
]);

const previewFlow = ref('kinks');
const previewFanDescription = ref('');
const previewDelivery = ref('4w-free');
const previewVideoLength = ref('5m-paid');

const previewKinksIntro =
  'I sold fresh produce from my garden! Here is my seasonal collections: peachs/mangoes/orange';
const previewClipsIntro =
  'Don’t be afraid to ask about customs! Any and every video idea will be taken seriously to ensure you have the best experience!';

const previewDeliveryOptions = [
  {
    value: '4w-free',
    label: '4 weeks',
    price: 'Free',
  },
];

const previewVideoLengthOptions = [
  {
    value: '5m-paid',
    label: '5 minutes',
    price: 'USD$ 5.99',
  },
];

const previewKinksFormOptions = ref([
  { id: 'peach', label: 'Peach 6pc', price: '+ USD$ 5.99', checked: true },
  { id: 'orange', label: 'Orange 6pc', price: '+ USD$ 5.99', checked: false },
  { id: 'mango', label: 'Mangoes 6pc', price: '+ USD$ 5.99', checked: false },
]);

const previewClipsFormOptions = ref([
  { id: 'cosplay', label: 'Wear cosplay', price: '+ USD$ 5.99', checked: true },
  { id: 'socks', label: 'Wear socks', price: '+ USD$ 5.99', checked: false },
  { id: 'stockings', label: 'Wear stockings', price: '+ USD$ 5.99', checked: false },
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
  { id: 'peach', label: 'Peach 6pc', price: '+ USD$ 5.99', checked: true },
  { id: 'orange', label: 'Orange 6pc', price: '+ USD$ 5.99', checked: false },
  { id: 'mango', label: 'Mangoes 6pc', price: '+ USD$ 5.99', checked: false },
]);


const summaryPricingItems = [
  { label: 'Delivery options', value: '4 weeks', price: '$25' },
  { label: 'Clip duration', value: '25 minutes', price: '$80' },
  { label: 'Special request', value: 'Exclusivity', price: '$120' },
  { label: 'T Shirt', value: 'Medium', price: '$20' },
  { label: 'Trouser', value: 'Extra Large', price: '$22' },
];
</script>

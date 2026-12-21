<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="fixed inset-0 z-[20999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="closeOrderDetail"
    />
  </Teleport>

  <BasePopup
    :model-value="modelValue"
    :popup-config="popupConfig"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <article
      ref="cardRef"
      data-component="cpr-order-detail-popup"
      class="flex w-full flex-col bg-gray-50/70 shadow-[0px_0px_10px_0px_rgba(0,0,0,0.25)] dark:bg-[#0C111D]"
      :class="isChat || isUploadClip || showMobileStartFooter ? 'h-full min-h-full' : 'min-h-full'"
    >
      <header class="flex shrink-0 items-stretch">
        <div
          class="flex w-14 shrink-0 items-center justify-center self-stretch p-2.5"
          :class="flowStripClass"
        >
          <img :src="flowIcon" alt="" class="size-9 shrink-0 object-contain" />
        </div>
        <div class="flex min-w-0 flex-1 items-center gap-1 bg-gray-50 px-4 py-2 ">
          <div class="min-w-0 flex-1">
            <p class="truncate text-xs leading-[18px]" :class="flowTitleClass">
              <span class="font-semibold">{{ flowLabel }}</span>
              <span class="font-normal"> {{ row?.orderId || '' }}</span>
            </p>
            <p class="truncate text-xs font-normal leading-[18px]" :class="flowTitleClass">
              {{ t('customRequest.orders.detail.receivedOn', { date: row?.createDate || '' }) }}
            </p>
          </div>
          <button
            type="button"
            data-popup-close
            class="inline-flex size-6 shrink-0 items-center justify-center border-0 bg-transparent p-0"
            :aria-label="t('customRequest.copy.p004')"
            @click="closeOrderDetail"
          >
            <img :src="icons.close" alt="" class="size-6" />
          </button>
        </div>
      </header>

      <template v-if="isUploadClip">
        <CprUploadClipPopup
          ref="uploadClipRef"
          :model-value="modelValue"
          @back="backToOrder"
          @submitted="onClipUploaded"
          @close-order="emit('update:modelValue', false)"
        />
      </template>

      <template v-else-if="isChat">
        <CprOrderChatPanel
          :mode="chatMode"
          :role="role"
          :party-name="row?.partyHandle || ''"
          :party-avatar="icons.avatar"
          :self-avatar="icons.avatar"
          :order-id="row?.orderId || row?.id || '123456'"
          :can-start-dispute="Boolean(detailView?.showStartDispute)"
          :dispute-resolved="isDisputeResolved"
          @back="backToOrder"
          @accept-clip="onAcceptClipFromChat"
          @escalate="onEscalateFromChat"
          @start-dispute="onStartDisputeFromDetail"
        />
      </template>

      <template v-else-if="isAddTracking">
        <div class="flex w-full shrink-0 flex-col px-4 py-2 ">
          <button
            type="button"
            class="inline-flex w-fit items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium uppercase leading-[18px] text-[#344054] dark:text-[#bdb8af]"
            @click="backToOrder"
          >
            <img :src="icons.back" alt="" class="size-4" />
            {{ t('customRequest.copy.p083') }}
          </button>
        </div>

        <div class="flex w-full flex-col items-end gap-4 p-4">
          <div class="flex w-full flex-col gap-4">
            <UnifiedSelect
              :model-value="engine.state.trackingMode"
              :options="trackingModeOptions"
              variant="dashboard"
              name="cpr-order-tracking-mode"
              dropdown-max-height="max-h-none"
              button-class="!h-auto !min-h-12 !items-center !gap-2.5 !rounded-t-lg !border-[#344054] !bg-white !py-2 !pl-2.5 !pr-[0.9375rem] dark:!border-[#766d61] dark:!bg-[#181a1b]"
              @update:model-value="onTrackingMode"
            />

            <template v-if="engine.state.trackingMode === 'manual'">
              <DashboardTextInput
                v-model="trackingCourier"
                :label-text="t('customRequest.copy.p247')"
                show-label
                :placeholder="t('customRequest.copy.p278')"
                show-tooltip
                :tooltip-text="t('customRequest.copy.p278')"
                tooltip-placement="top"
                :tooltip-icon="icons.help"
              />
              <DashboardTextInput
                v-model="trackingNumber"
                :label-text="t('customRequest.copy.p248')"
                show-label
                :placeholder="t('customRequest.copy.p281')"
                show-tooltip
                :tooltip-text="t('customRequest.copy.p282')"
                tooltip-placement="top"
                :tooltip-icon="icons.help"
              />
            </template>

            <div
              v-else-if="engine.state.screenshotUrl"
              class="relative w-full overflow-hidden rounded-xl"
            >
              <img
                :src="engine.state.screenshotUrl"
                alt=""
                class="block max-h-[361px] w-full object-cover object-top"
              />
              <button
                type="button"
                class="absolute right-0 top-0 z-[1] inline-flex size-6 items-center justify-center border-0 bg-[#FF4405] p-0"
                :aria-label="t('customRequest.copy.p004')"
                @click="clearScreenshot"
              >
                <img :src="icons.trash" alt="" class="size-5 shrink-0 object-contain" />
              </button>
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
              @file-selected="onScreenshot"
            />
          </div>

          <div
            v-if="showTrackingSubmit"
            :class="trackingReady ? 'filter drop-shadow-[4px_4px_0px_#000000] hover:drop-shadow-[4px_4px_0px_#07F468]' : ''"
          >
            <DashboardPrimaryButton
              theme="cprEditDetail"
              :text="trackingReady ? t('customRequest.copy.p029') : t('customRequest.copy.p083')"
              :left-icon="trackingReady ? icons.check : icons.plus"
              :disabled="!trackingReady"
              :wrapper-overrides="btnWrappers"
              @click="onAddTracking"
            />
          </div>
        </div>
      </template>

      <template v-else-if="isEditRequirements">
        <div class="flex w-full shrink-0 flex-col px-4 py-2 ">
          <button
            type="button"
            class="inline-flex w-fit items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium uppercase leading-[18px] text-[#344054] dark:text-[#bdb8af]"
            @click="backToOrder"
          >
            <img :src="icons.back" alt="" class="size-4" />
            {{ t('customRequest.copy.p122') }}
          </button>
        </div>

        <div class="flex w-full flex-col items-end gap-4 p-4">
          <div class="flex w-full flex-col gap-4">
            <DashboardTextInput
              v-model="editMessage"
              :label-text="t('customRequest.copy.p252')"
              show-label
              type="textarea"
              text-area-rows="5"
              :placeholder="t('customRequest.copy.p253')"
              wrapper-class="!items-start !h-auto !py-2 !bg-white dark:!bg-[#181a1b]"
            />

            <div class="flex w-full flex-col gap-1.5">
              <label class="text-sm font-medium leading-5 text-[#667085] dark:text-[#9e9589]">
                {{ t('customRequest.copy.p362') }}
              </label>
              <UnifiedSelect
                :model-value="editDelivery"
                :options="editDeliveryOptions"
                variant="dashboard"
                name="cpr-edit-delivery-options"
                dropdown-max-height="max-h-none"
                button-class="!rounded-none !rounded-t-[2px] md:!rounded-none md:!rounded-t-[2px] !border-black dark:!border-[#181a1b]"
                @update:model-value="onEditDelivery"
              />
            </div>

            <DashboardTextInput
              v-model="editClipPrice"
              theme="transparent"
              :label-text="t('customRequest.copy.p258')"
              show-label
              left-span
              :left-span-text="t('customRequest.copy.p259')"
              :left-span-class="editAddonLeftClass"
              :placeholder="t('customRequest.copy.p260')"
              :input-class="editAddonPriceClass"
              wrapper-class="!gap-0 !pl-0 !pr-3"
            />
            <DashboardTextInput
              v-model="editSpecialPrice"
              theme="transparent"
              :label-text="t('customRequest.copy.p262')"
              show-label
              left-span
              :left-span-text="t('customRequest.copy.p263')"
              :left-span-class="editAddonLeftClass"
              :placeholder="t('customRequest.copy.p260')"
              :input-class="editAddonPriceClass"
              wrapper-class="!gap-0 !pl-0 !pr-3"
            />
            <DashboardTextInput
              v-model="editShirtPrice"
              theme="transparent"
              :label-text="t('customRequest.copy.p265')"
              show-label
              left-span
              :left-span-text="t('customRequest.copy.p266')"
              :left-span-class="editAddonLeftClass"
              :placeholder="t('customRequest.copy.p260')"
              :input-class="editAddonPriceClass"
              wrapper-class="!gap-0 !pl-0 !pr-3"
            />
            <DashboardTextInput
              v-model="editTrouserPrice"
              theme="transparent"
              :label-text="t('customRequest.copy.p268')"
              show-label
              left-span
              :left-span-text="t('customRequest.copy.p269')"
              :left-span-class="editAddonLeftClass"
              :placeholder="t('customRequest.copy.p260')"
              :input-class="editAddonPriceClass"
              wrapper-class="!gap-0 !pl-0 !pr-3"
            />
            <DashboardTextInput
              v-model="editAdjustment"
              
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

          <div
            v-if="editDirty"
            class="flex w-full items-end justify-between gap-2.5"
          >
            <div class="min-w-0 flex-1 text-[#0C111D] dark:text-[#dbd8d3]">
              <p class="truncate text-xs font-medium leading-[18px]">
                {{ t('customRequest.copy.p632') }}
              </p>
              <p class="truncate text-2xl font-semibold leading-8">
                {{ editTotalAfterLabel }}
              </p>
              <p class="truncate text-xs font-normal leading-[18px]">
                (<span class="font-semibold">{{ editTotalBeforeLabel }}</span> {{ t('customRequest.copy.p634') }})
              </p>
            </div>
            <div class="shrink-0 filter drop-shadow-[3px_3px_0px_#000000] group hover:drop-shadow-[3px_3px_0px_#07F468]">
              <DashboardPrimaryButton
                theme="cprPopupCreateOrder"
                :text="t('customRequest.copy.p633')"
                custom-class="!w-max"
                :wrapper-overrides="btnWrappers"
                @click="onSubmitRequirements"
              />
            </div>
          </div>
        </div>
      </template>

      <template v-else>
      <div class="flex w-full flex-col" :class="showMobileStartFooter ? 'min-h-0 flex-1 overflow-y-auto' : ''">
      <NotificationCard
        v-if="delayAlert"
        theme="cprOrderAlert"
        :variant="delayAlert.variant"
        :title="delayAlert.title"
        :description="delayAlert.description"
        :icon="delayAlert.icon"
        :closable="false"
      >
        <template v-if="delayAlert.footer" #actions>
          <div
            v-if="delayAlert.showDecideActions"
            class="flex w-full flex-wrap items-center justify-end gap-2"
          >
            <p class="mr-auto text-xs text-[#bc1b06]">{{ delayAlert.footer }}</p>
            <DashboardPrimaryButton
              theme="cprToastWait"
              :text="t('customRequest.copy.p105')"
              :left-icon="icons.hourglassWait"
              :wrapper-overrides="btnWrappers"
              @click="openWaitConfirm"
            />
            <DashboardPrimaryButton
              theme="cprToastRefund"
              :text="t('customRequest.copy.p106')"
              :left-icon="icons.creditCard"
              :wrapper-overrides="btnWrappers"
              @click="onRefundOrder"
            />
          </div>
          <p
            v-else
            class="w-full pt-1 pb-1 text-right text-xs"
            :class="delayAlert.footerClass"
          >
            {{ delayAlert.footer }}
          </p>
        </template>
      </NotificationCard>

      <CprOrderStatusBanner
        v-if="detailView"
        :flow="flow"
        :title="t(`customRequest.copy.${detailView.titleKey}`)"
        :description="t(`customRequest.copy.${detailView.descriptionKey}`)"
        :description-extra="detailView.descriptionExtraKey ? t(`customRequest.copy.${detailView.descriptionExtraKey}`) : ''"
        :show-steps="detailView.showSteps"
        :steps="steps"
        :filled-count="detailView.filledCount"
        :active-step="detailView.activeStep"
        :show-primary-action="Boolean(detailView.primaryTextKey)"
        :primary-action-text="detailView.primaryTextKey ? t(`customRequest.copy.${detailView.primaryTextKey}`) : ''"
        :primary-action-icon="primaryActionIcon"
        :primary-action-theme="detailView.primaryTextKey === 'p083' ? 'cprAddTracking' : 'cprStatusPrimary'"
        :show-secondary-action="Boolean(detailView.secondaryTextKey)"
        :secondary-action-text="detailView.secondaryTextKey ? t(`customRequest.copy.${detailView.secondaryTextKey}`) : ''"
        :secondary-action-icon="secondaryActionIcon"
        :secondary-action-theme="detailView.secondaryTheme"
        @primary-action="onBannerPrimary"
      />

      <CprOrderTracking
        v-if="detailView?.showTracking"
        :show-edit-button="Boolean(detailView.showTrackingEdit)"
        @edit="openTrackingStep"
      >
        <template v-if="savedScreenshot" #primary>
          <CprOrderTrackingScreenshot
            :src="savedScreenshot"
            :icon="icons.monitor"
          />
        </template>
        <template v-else-if="savedManualTracking" #primary>
          <CprIconLabel :icon="icons.truck" :label="t('customRequest.copy.p247')">
            <a
              href="#"
              class="text-sm leading-5 text-black underline dark:text-[#e8e6e3]"
              @click.prevent
            >{{ displayCourier }}</a>
          </CprIconLabel>
        </template>
        <template v-if="savedManualTracking" #secondary>
          <CprIconLabel :icon="icons.mark" :label="t('customRequest.copy.p248')">
            <div class="flex items-center gap-2">
              <p class="text-sm leading-5 text-black dark:text-[#e8e6e3]">{{ displayTrackingNumber }}</p>
              <button
                type="button"
                class="inline-flex size-4 shrink-0 items-center justify-center border-0 bg-transparent p-0"
                :aria-label="t('customRequest.copy.p249')"
                @click="copyTrackingNumber"
              >
                <img :src="icons.copy" alt="" class="size-4" />
              </button>
            </div>
          </CprIconLabel>
        </template>
      </CprOrderTracking>

      <CprOrderPayment v-if="detailView?.showPayment">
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

      <!-- Fan clips complete — Custom clip + Start Dispute Chat (Figma 14:180530 / flow 14:180079) -->
      <div
        v-if="detailView?.showDeliveredClip || detailView?.showStartDispute"
        class="flex w-full flex-col gap-4 px-4 py-6"
      >
        <template v-if="detailView?.showDeliveredClip">
          <p class="w-full text-sm font-semibold leading-5 text-[#344054] dark:text-[#bdb8af]">
            {{ t('customRequest.copy.p654') }}
          </p>
          <div class="flex w-full items-center justify-between gap-2">
            <div class="flex min-w-0 items-center gap-1">
              <img :src="icons.film" alt="" class="size-4 shrink-0 object-contain" />
              <p class="truncate text-sm font-medium leading-5 text-[#0C111D] dark:text-[#dbd8d3]">
                {{ t('customRequest.copy.p655') }}
              </p>
            </div>
            <button
              type="button"
              class="inline-flex shrink-0 items-center gap-1 border-0 bg-transparent p-0 text-xs font-medium leading-[18px] text-[#344054] dark:text-[#bdb8af]"
              @click="onViewDeliveredClip"
            >
              <img :src="icons.eye" alt="" class="size-4 object-contain brightness-0 dark:brightness-0 dark:invert" />
              {{ t('customRequest.copy.p089') }}
            </button>
          </div>
        </template>

        <NotificationCard
          v-if="detailView?.showStartDispute"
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
                :left-icon="icons.messageAlert"
                :wrapper-overrides="btnWrappers"
                @click="onStartDisputeFromDetail"
              />
            </div>
          </template>
        </NotificationCard>
      </div>

      <CprOrderSummaryConversation
        :flow="flow"
        :avatar="icons.avatar"
        :name="row?.partyHandle || ''"
        :email="t('customRequest.copy.p234')"
        :party-label-text="role === 'model' ? t('customRequest.orders.columns.from') : t('customRequest.orders.columns.to')"
        :message-label-text="role === 'model' ? t('customRequest.copy.p610') : t('customRequest.copy.p609')"
        :chat-button-text="(detailView?.showStartDispute || detailView?.showDeliveredClip || isDisputeResolved)
          ? t('customRequest.copy.p653')
          : ''"
        :request-title="role === 'fan' && flow === 'kinks' ? t('customRequest.copy.p240') : ''"
        :request-description="role === 'fan' && flow === 'kinks' ? t('customRequest.copy.p241') : ''"
        :message="savedRequirements?.message || t('customRequest.copy.p238')"
        @open-chat="onOpenChat"
      />

      <CprOrderSummaryPricing
        :items="pricingItems"
        :adjustment="pricingAdjustment"
        :total="pricingTotal"
        :show-confirm-button="Boolean((detailView?.showConfirm && !showMobileStartFooter) || detailView?.showEditRequirements || detailView?.showPayNow)"
        :confirm-button-text="detailView?.showEditRequirements
          ? t('customRequest.copy.p631')
          : detailView?.showPayNow
            ? t('customRequest.copy.p096')
            : ''"
        :confirm-button-icon="detailView?.showEditRequirements
          ? icons.edit02
          : detailView?.showPayNow
            ? icons.pay
            : ''"
        @confirm="onPricingConfirm"
      />

      <div
        v-if="(detailView?.showModelActions || detailView?.showBlock) && !showMobileStartFooter"
        class="flex flex-wrap items-center gap-4 px-4 py-6"
      >
        <DashboardPrimaryButton
          v-if="detailView?.showModelActions"
          theme="cprRequestDeclineOrder"
          :text="t('customRequest.orders.menu.requestDecline')"
          :left-icon="icons.decline"
          :wrapper-overrides="btnWrappers"
          @click="openDeclineForm"
        />
        <DashboardPrimaryButton
          theme="cprBlockUser"
          :text="t('customRequest.copy.p129')"
          :left-icon="icons.block"
          :wrapper-overrides="btnWrappers"
          @click="emit('block')"
        />
      </div>
      </div>
      <div
        v-if="showMobileStartFooter"
        class=" bottom-0 z-10 mt-auto flex w-full shrink-0 items-end justify-end gap-2 "
      >
        <DashboardPrimaryButton
          theme="cprRequestDecline"
          :text="t('customRequest.copy.p131')"
          :left-icon="icons.decline"
          custom-class="shrink-0 whitespace-nowrap"
          :wrapper-overrides="btnWrappers"
          @click="openDeclineForm"
        />
        <div class="w-max shrink-0 pointer-events-none filter drop-shadow-[3px_3px_0px_#000000] has-[button:hover]:drop-shadow-[3px_3px_0px_#07F468]">
          <DashboardPrimaryButton
            data-action="confirm"
            theme="cprPopupCreateOrder"
            :text="t('customRequest.copy.p076')"
            :left-icon="icons.check"
            custom-class="!w-max shrink-0 whitespace-nowrap pointer-events-auto"
            :wrapper-overrides="btnWrappers"
            @click="onPricingConfirm"
          />
        </div>
      </div>
      </template>
    </article>
  </BasePopup>

  <Teleport to="body">
    <div
      v-if="showDeclineOrder"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="showDeclineOrder = false"
    />
  </Teleport>
  <BasePopup
    :model-value="showDeclineOrder"
    :popup-config="declinePopupConfig"
    @update:model-value="showDeclineOrder = $event"
  >
    <DeclineOrderPopup
      :key="declineFormKey"
      class="max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-[10px]"
      :party-handle="row?.partyHandle || ''"
      @close="showDeclineOrder = false"
      @decline="onDeclineOrder"
    />
  </BasePopup>

  <Teleport to="body">
    <div
      v-if="showDeclinedResult"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="showDeclinedResult = false"
    />
  </Teleport>
  <BasePopup
    :model-value="showDeclinedResult"
    :popup-config="declinedResultPopupConfig"
    @update:model-value="showDeclinedResult = $event"
  >
    <OrderDeclinedPopup
      class="max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-[10px]"
      @close="showDeclinedResult = false"
    />
  </BasePopup>

  <Teleport to="body">
    <div
      v-if="showWaitConfirm"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="showWaitConfirm = false"
    />
  </Teleport>
  <BasePopup
    :model-value="showWaitConfirm"
    :popup-config="waitConfirmPopupConfig"
    @update:model-value="showWaitConfirm = $event"
  >
    <WaitForModelPopup
      class="max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-[10px]"
      @cancel="showWaitConfirm = false"
      @confirm="onConfirmWait"
    />
  </BasePopup>

  <Teleport to="body">
    <div
      v-if="showRefundSent"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="closeRefundSent"
    />
  </Teleport>
  <BasePopup
    :model-value="showRefundSent"
    :popup-config="refundSentPopupConfig"
    @update:model-value="onRefundSentVisibility"
  >
    <RefundRequestPopup
      class="max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-[10px]"
      @close="closeRefundSent"
    />
  </BasePopup>

  <Teleport to="body">
    <div
      v-if="showFileComplaint"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="showFileComplaint = false"
    />
  </Teleport>
  <BasePopup
    :model-value="showFileComplaint"
    :popup-config="fileComplaintPopupConfig"
    @update:model-value="showFileComplaint = $event"
  >
    <FileComplaintPopup
      class="max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-[10px]"
      @back="showFileComplaint = false"
      @start-chat="onStartDisputeChat"
    />
  </BasePopup>

  <Teleport to="body">
    <div
      v-if="showMarkResolved"
      class="fixed inset-0 z-[21999] cursor-pointer bg-black/5 backdrop-blur-[7.5px]"
      aria-hidden="true"
      @click="showMarkResolved = false"
    />
  </Teleport>
  <BasePopup
    :model-value="showMarkResolved"
    :popup-config="markResolvedPopupConfig"
    @update:model-value="showMarkResolved = $event"
  >
    <CprMarkOrderResolvedPopup
      @back="showMarkResolved = false"
      @confirm="onConfirmMarkResolved"
    />
  </BasePopup>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import breakpoints from '@/composables/breakpoints.js';
import BasePopup from '@/components/ui/popups/BasePopup.vue';
import DashboardPrimaryButton from '@/components/ui/buttons/DashboardPrimaryButton.vue';
import CprOrderStatusBanner from '@/dev/components/cpr-components/CprOrderStatusBanner.vue';
import CprOrderPayment from '@/dev/components/cpr-components/CprOrderPayment.vue';
import CprOrderTracking from '@/dev/components/cpr-components/CprOrderTracking.vue';
import CprOrderTrackingScreenshot from '@/dev/components/cpr-components/CprOrderTrackingScreenshot.vue';
import CprIconLabel from '@/dev/components/cpr-components/CprIconLabel.vue';
import CprOrderSummaryConversation from '@/dev/components/cpr-components/CprOrderSummaryConversation.vue';
import CprOrderSummaryPricing from '@/dev/components/cpr-components/CprOrderSummaryPricing.vue';
import DeclineOrderPopup from '@/dev/components/cpr-components/DeclineOrderPopup.vue';
import OrderDeclinedPopup from '@/dev/components/cpr-components/OrderDeclinedPopup.vue';
import WaitForModelPopup from '@/dev/components/cpr-components/WaitForModelPopup.vue';
import RefundRequestPopup from '@/dev/components/cpr-components/RefundRequestPopup.vue';
import CprUploadClipPopup from '@/dev/components/cpr-components/CprUploadClipPopup.vue';
import CprOrderChatPanel from '@/dev/components/cpr-components/CprOrderChatPanel.vue';
import FileComplaintPopup from '@/dev/components/cpr-components/FileComplaintPopup.vue';
import CprMarkOrderResolvedPopup from '@/dev/components/cpr-components/CprMarkOrderResolvedPopup.vue';
import NotificationCard from '@/components/ui/card/dashboard/NotificationCard.vue';
import UnifiedSelect from '@/components/ui/dropdowns/select/UnifiedSelect.vue';
import DashboardTextInput from '@/components/forms/inputs/DashboardTextInput.vue';
import ThumbnailUploader from '@/components/media/uploader/parts/ThumbnailUploader.vue';
import { useCprSrcMap } from '@/dev/components/cpr-components/cprAssets.js';
import {
  CPR_ORDER_SUBSTEP,
  createCustomRequestOrderEngine,
  getOrderDetailView,
  orderDetailSteps,
} from '@/dev/utils/customRequest/customRequestOrder.flow.js';
import { flowVisual } from '@/dev/components/cpr-components/cprCustomRequestOrdersTable.config.js';
import { useCprLiveOrdersStore } from '@/stores/useCprLiveOrdersStore.js';
import { createDashboardSidebarSlideInConfig } from '@/systems/dashboard/createDashboardSidebarSlideInConfig.js';

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  row: { type: Object, default: null },
  role: {
    type: String,
    default: 'model',
    validator: (value) => ['model', 'fan'].includes(value),
  },
  initialSubstep: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['update:modelValue', 'decline', 'block', 'status-change', 'pay', 'create-order']);
const { t } = useI18n();

const engine = createCustomRequestOrderEngine();
const isAddTracking = computed(() => engine.substep === CPR_ORDER_SUBSTEP.addTracking);
const isEditRequirements = computed(() => engine.substep === CPR_ORDER_SUBSTEP.editRequirements);
const isUploadClip = computed(() => engine.substep === CPR_ORDER_SUBSTEP.uploadClip);
const isChat = computed(() => engine.substep === CPR_ORDER_SUBSTEP.chat);
const chatMode = ref('chat');
const showFileComplaint = ref(false);
const showMarkResolved = ref(false);
/** Local latch — hides Start Dispute even if row sync lags after resolve */
const disputeResolvedLocal = ref(false);
const cardRef = ref(null);
const uploadClipRef = ref(null);

function closeOrderDetail() {
  if (isUploadClip.value && uploadClipRef.value?.promptDiscardIfNeeded()) return;
  emit('update:modelValue', false);
}

watch(
  () => [props.row?.id, props.row?.disputeResolved],
  () => {
    disputeResolvedLocal.value = Boolean(props.row?.disputeResolved);
  },
  { immediate: true },
);

const isDisputeResolved = computed(() => (
  Boolean(props.row?.disputeResolved) || disputeResolvedLocal.value
));

function openTrackingStep() {
  engine.goToSubstep(CPR_ORDER_SUBSTEP.addTracking);
}

function openUploadClipStep() {
  engine.goToSubstep(CPR_ORDER_SUBSTEP.uploadClip);
}

function openChatStep(mode = 'chat') {
  chatMode.value = ['dispute', 'escalated', 'resolved'].includes(mode) ? mode : 'chat';
  engine.goToSubstep(CPR_ORDER_SUBSTEP.chat);
}

/** OPEN CHAT / CHAT HISTORY — dispute CTA is separate on fan complete (Figma 14:180530) */
function onOpenChat() {
  // Already resolved → reopen closed dispute thread, not Start Dispute chat
  openChatStep(isDisputeResolved.value ? 'resolved' : 'chat');
}

/** Start Dispute Chat on complete detail → file-complaint popup → dispute chat */
function onStartDisputeFromDetail() {
  showFileComplaint.value = true;
}

function onStartDisputeChat() {
  showFileComplaint.value = false;
  openChatStep('dispute');
  // Table → In Dispute (In Progress) + model toast (Figma 13:145814)
  emit('status-change', {
    statusKey: 'inDispute',
    action: 'disputeStarted',
    orderId: props.row?.id,
  });
}

function onViewDeliveredClip() {
  emit('status-change', {
    statusKey: 'complete',
    action: 'viewClip',
    orderId: props.row?.id,
  });
}

/** “Our dispute has been resolved” → mark-resolved popup (Figma 14:180525) */
function onAcceptClipFromChat() {
  showMarkResolved.value = true;
}

function onConfirmMarkResolved() {
  showMarkResolved.value = false;
  chatMode.value = 'resolved';
  disputeResolvedLocal.value = true;
  // Model toast — fan marked dispute resolved (Figma 14:180617)
  emit('status-change', {
    statusKey: 'complete',
    action: 'disputeResolved',
    orderId: props.row?.id,
  });
}

function onEscalateFromChat() {
  // Figma 14:180330 — escalated dispute chat (support involved)
  chatMode.value = 'escalated';
}

function openEditRequirements() {
  seedEditForm();
  engine.goToSubstep(CPR_ORDER_SUBSTEP.editRequirements);
}

function onPricingConfirm() {
  if (detailView.value?.showEditRequirements) {
    openEditRequirements();
    return;
  }
  if (detailView.value?.showPayNow) {
    emit('pay');
    return;
  }
  emit('create-order');
}

function onSubmitRequirements() {
  if (!editDirty.value) return;
  const delivery = editDeliveryMeta();
  const requirements = {
    message: editMessage.value,
    delivery: editDelivery.value,
    deliveryLabel: delivery.label,
    deliveryPrice: delivery.price,
    clipPrice: formatLinePrice(editClipPrice.value),
    specialPrice: formatLinePrice(editSpecialPrice.value),
    shirtPrice: formatLinePrice(editShirtPrice.value),
    trouserPrice: formatLinePrice(editTrouserPrice.value),
    adjustment: Number(editAdjustment.value) || 0,
    totalLabel: editTotalAfterLabel.value,
  };
  localRequirements.value = requirements;
  if (props.row?.id) {
    liveOrders.updateOrder(props.row.id, {
      requirements,
      total: String(parseMoney(editTotalAfterLabel.value)),
    });
  }
  editSnapshot.value = editFingerprint();
  backToOrder();
}

const editMessage = ref('');
const editDelivery = ref('4w-25');
const editClipPrice = ref('');
const editSpecialPrice = ref('');
const editShirtPrice = ref('');
const editTrouserPrice = ref('');
const editAdjustment = ref(0);
const editSnapshot = ref('');
const localRequirements = ref(null);
const liveOrders = useCprLiveOrdersStore();
const EDIT_BASE_TOTAL = 332.9;
const FIGMA_LINE_SUM = 25 + 80 + 120 + 20 + 22;

const savedRequirements = computed(() => (
  localRequirements.value || props.row?.requirements || null
));

function parseMoney(raw) {
  const value = Number(String(raw ?? '').replace(/[^0-9.-]/g, ''));
  return Number.isNaN(value) ? 0 : value;
}

function formatUsd(amount) {
  const value = Number(amount);
  if (Number.isNaN(value)) return 'USD$ 0';
  return `USD$ ${Number(value.toFixed(1))}`;
}

function formatLinePrice(raw) {
  return `$${parseMoney(raw)}`;
}

function formatAdjustment(amount) {
  const value = Number(amount);
  if (!value) return '';
  return `-USD$ ${value}`;
}

function editFingerprint() {
  return JSON.stringify({
    message: editMessage.value,
    delivery: editDelivery.value,
    clip: editClipPrice.value,
    special: editSpecialPrice.value,
    shirt: editShirtPrice.value,
    trouser: editTrouserPrice.value,
    adjustment: Number(editAdjustment.value) || 0,
  });
}

const editDirty = computed(() => (
  Boolean(editSnapshot.value) && editFingerprint() !== editSnapshot.value
));

function editDeliveryMeta() {
  return editDeliveryOptions.value.find((option) => option.value === editDelivery.value)
    || editDeliveryOptions.value[0];
}

const editLineTotal = computed(() => (
  parseMoney(editDeliveryMeta()?.price)
  + parseMoney(editClipPrice.value)
  + parseMoney(editSpecialPrice.value)
  + parseMoney(editShirtPrice.value)
  + parseMoney(editTrouserPrice.value)
));

const editTotalBeforeLabel = computed(() => (
  formatUsd(EDIT_BASE_TOTAL + (editLineTotal.value - FIGMA_LINE_SUM))
));
const editTotalAfterLabel = computed(() => (
  formatUsd(EDIT_BASE_TOTAL + (editLineTotal.value - FIGMA_LINE_SUM) + (Number(editAdjustment.value) || 0))
));

const editAddonLeftClass =
  '!pl-3 !pr-0 !py-2 !font-normal !text-base !leading-6 !text-[#475467] dark:!text-[#b1aba0]';
const editAddonPriceClass =
  'w-full max-w-full box-border !pl-3 !pr-0 py-2 text-base text-right text-[#101828] dark:text-[#d6d3cd] border-none bg-transparent outline-none placeholder:text-base placeholder:text-right placeholder:text-[#667085] dark:placeholder:text-[#9e9589] placeholder:font-sans';

const editDeliveryOptions = computed(() => [
  { value: '4w-25', label: t('customRequest.copy.p379'), price: t('customRequest.copy.p260') },
  { value: '2w-50', label: t('customRequest.copy.p380'), price: t('customRequest.copy.p381') },
  { value: '1w-100', label: t('customRequest.copy.p382'), price: t('customRequest.copy.p383') },
]);

function onEditDelivery(value) {
  editDelivery.value = value && typeof value === 'object' ? (value.value ?? '4w-25') : (value ?? '4w-25');
}

function seedEditForm() {
  const saved = savedRequirements.value;
  editMessage.value = saved?.message || t('customRequest.copy.p617');
  editDelivery.value = saved?.delivery || '4w-25';
  editClipPrice.value = saved?.clipPrice || t('customRequest.copy.p399');
  editSpecialPrice.value = saved?.specialPrice || t('customRequest.copy.p400');
  editShirtPrice.value = saved?.shirtPrice || t('customRequest.copy.p402');
  editTrouserPrice.value = saved?.trouserPrice || t('customRequest.copy.p403');
  editAdjustment.value = saved?.adjustment ?? 0;
  editSnapshot.value = editFingerprint();
}

const trackingCourier = computed({
  get: () => engine.state.courier,
  set: (value) => engine.setState('courier', value),
});

const trackingNumber = computed({
  get: () => engine.state.trackingNumber,
  set: (value) => engine.setState('trackingNumber', value),
});

const trackingReady = computed(() => {
  if (engine.state.trackingMode === 'screenshot') return Boolean(engine.state.screenshotUrl);
  return Boolean(String(engine.state.courier || '').trim() && String(engine.state.trackingNumber || '').trim());
});

const showTrackingSubmit = computed(() => (
  engine.state.trackingMode !== 'screenshot' || Boolean(engine.state.screenshotUrl)
));

const trackingModeOptions = computed(() => [
  {
    value: 'manual',
    label: t('customRequest.copy.p384'),
    description: t('customRequest.copy.p385'),
    icon: icons.value.edit,
  },
  {
    value: 'screenshot',
    label: t('customRequest.copy.p386'),
    description: t('customRequest.copy.p387'),
    icon: icons.value.upload,
  },
]);

const trackingByOrder = ref({});

/** Local + live-store snapshot of saved tracking for this order card. */
function snapshotTracking() {
  return {
    trackingMode: engine.state.trackingMode,
    courier: engine.state.courier,
    trackingNumber: engine.state.trackingNumber,
    screenshotUrl: engine.state.screenshotUrl,
    screenshotName: engine.state.screenshotName,
    trackingSaved: engine.state.trackingSaved,
  };
}

function persistTracking(snapshot = snapshotTracking()) {
  const id = props.row?.id;
  if (!id) return snapshot;
  trackingByOrder.value = {
    ...trackingByOrder.value,
    [id]: snapshot,
  };
  return snapshot;
}

function applyTrackingSnapshot(snapshot) {
  engine.setState('trackingMode', snapshot?.trackingMode || 'manual', { silent: true });
  engine.setState('courier', snapshot?.courier || '', { silent: true });
  engine.setState('trackingNumber', snapshot?.trackingNumber || '', { silent: true });
  engine.setState('screenshotUrl', snapshot?.screenshotUrl || '', { silent: true });
  engine.setState('screenshotName', snapshot?.screenshotName || '', { silent: true });
  engine.setState('trackingSaved', Boolean(snapshot?.trackingSaved), { silent: true });
}

function resetTracking() {
  if (engine.state.screenshotUrl?.startsWith('blob:')) {
    const id = props.row?.id;
    const kept = id
      ? (trackingByOrder.value[id]?.screenshotUrl || props.row?.tracking?.screenshotUrl)
      : '';
    if (engine.state.screenshotUrl !== kept) {
      URL.revokeObjectURL(engine.state.screenshotUrl);
    }
  }
  applyTrackingSnapshot(null);
}

function restoreTrackingForRow() {
  const id = props.row?.id;
  const saved = (id && trackingByOrder.value[id]) || props.row?.tracking || null;
  if (saved?.trackingSaved) applyTrackingSnapshot(saved);
  else if (saved) applyTrackingSnapshot(saved);
  else resetTracking();
}

function fileToDataUrl(file) {
  return new Promise((resolve) => {
    if (!file) {
      resolve('');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

async function resolveScreenshotUrl(url) {
  if (!url) return '';
  if (!url.startsWith('blob:')) return url;
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return await fileToDataUrl(blob);
  } catch {
    return url;
  }
}

function leaveTrackingSubstep() {
  if (engine.substep) engine.goToSubstep(null);
  chatMode.value = 'chat';
}

function backToOrder() {
  restoreTrackingForRow();
  leaveTrackingSubstep();
}

function onBannerPrimary() {
  if (detailView.value?.primaryTextKey === 'p083') {
    openTrackingStep();
    return;
  }
  if (detailView.value?.primaryTextKey === 'p079') {
    openUploadClipStep();
  }
}

function onClipUploaded(clip) {
  if (props.row?.id && clip) {
    liveOrders.updateOrder(props.row.id, { clip });
  }
  engine.goToSubstep(null);
  emit('status-change', {
    statusKey: 'reviewing',
    action: 'viewClip',
    orderId: props.row?.id,
    clip,
  });
}

function onTrackingMode(value) {
  const next = value && typeof value === 'object' ? (value.value ?? 'manual') : (value ?? 'manual');
  engine.setState('trackingMode', next);
}

function onScreenshot(payload) {
  if (engine.state.screenshotUrl?.startsWith('blob:')) {
    URL.revokeObjectURL(engine.state.screenshotUrl);
  }
  engine.setState('screenshotUrl', payload?.objectUrl || '');
  engine.setState('screenshotName', payload?.file?.name || '');
}

function clearScreenshot() {
  if (engine.state.screenshotUrl?.startsWith('blob:')) {
    URL.revokeObjectURL(engine.state.screenshotUrl);
  }
  engine.setState('screenshotUrl', '');
  engine.setState('screenshotName', '');
}

const activeTracking = computed(() => {
  if (engine.state.trackingSaved) return snapshotTracking();
  const local = props.row?.id ? trackingByOrder.value[props.row.id] : null;
  if (local?.trackingSaved) return local;
  if (props.row?.tracking?.trackingSaved) return props.row.tracking;
  return local || props.row?.tracking || null;
});

const savedScreenshot = computed(() => {
  const tracking = activeTracking.value;
  if (!tracking?.trackingSaved || tracking.trackingMode !== 'screenshot') return '';
  return tracking.screenshotUrl || '';
});

const savedManualTracking = computed(() => {
  const tracking = activeTracking.value;
  return Boolean(tracking?.trackingSaved && tracking.trackingMode === 'manual');
});

const displayCourier = computed(() => {
  const tracking = activeTracking.value;
  if (savedManualTracking.value && tracking?.courier) return tracking.courier;
  return t('customRequest.copy.p359');
});

const displayTrackingNumber = computed(() => {
  const tracking = activeTracking.value;
  if (savedManualTracking.value && tracking?.trackingNumber) return tracking.trackingNumber;
  return t('customRequest.copy.p360');
});

async function onAddTracking() {
  if (!trackingReady.value) return;
  engine.setState('trackingSaved', true);
  if (engine.state.trackingMode === 'screenshot') {
    const stableUrl = await resolveScreenshotUrl(engine.state.screenshotUrl);
    if (stableUrl && stableUrl !== engine.state.screenshotUrl) {
      if (engine.state.screenshotUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(engine.state.screenshotUrl);
      }
      engine.setState('screenshotUrl', stableUrl);
    }
  }
  const tracking = persistTracking();
  if (props.row?.id) {
    liveOrders.updateOrder(props.row.id, { tracking });
  }
  leaveTrackingSubstep();
  emit('status-change', {
    statusKey: 'complete',
    action: 'viewTracking',
    orderId: props.row?.id,
    tracking,
  });
}

function copyTrackingNumber() {
  const value = displayTrackingNumber.value;
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value);
}

const showDeclineOrder = ref(false);
const showDeclinedResult = ref(false);
const showWaitConfirm = ref(false);
const showRefundSent = ref(false);
const declineFormKey = ref(0);

const nestedPopupShell = {
  actionType: 'popup',
  position: 'center',
  customEffect: 'instant',
  speed: '0ms',
  closeSpeed: '0ms',
  closeEffect: 'instant',
  shouldShowOverlay: false,
  forceZIndex: 22000,
  shouldCloseOnOutsideClick: false,
  shouldCloseOnEscape: true,
  shouldLockBodyScroll: true,
  scrollable: true,
  height: { default: 'auto' },
  maxHeight: { default: '90vh' },
};

const declinePopupConfig = computed(() => compactBottomSheetConfig('547px', { scrollable: true }));

const declinedResultPopupConfig = computed(() => compactBottomSheetConfig('416px'));

function compactBottomSheetConfig(desktopWidth, { scrollable = false } = {}) {
  if (breakpoints.state.mobile) {
    return createDashboardSidebarSlideInConfig({
      from: 'bottom',
      offset: '0px',
      width: '100%',
      height: 'auto',
      maxHeight: '100%',
      shouldShowOverlay: false,
      shouldCloseOnOutsideClick: false,
      shouldCloseOnEscape: true,
      shouldLockBodyScroll: true,
      scrollable,
      speed: '300ms',
      closeSpeed: '300ms',
      forceZIndex: 22000,
    });
  }
  return {
    ...nestedPopupShell,
    width: desktopWidth,
  };
}

const waitConfirmPopupConfig = computed(() => compactBottomSheetConfig('416px'));

const refundSentPopupConfig = computed(() => compactBottomSheetConfig('416px'));

const fileComplaintPopupConfig = computed(() => compactBottomSheetConfig('512px'));

const markResolvedPopupConfig = {
  ...nestedPopupShell,
  width: { '<768': '100%', default: '512px' },
};

function closeNestedPopups() {
  showDeclineOrder.value = false;
  showDeclinedResult.value = false;
  showWaitConfirm.value = false;
  showRefundSent.value = false;
  showFileComplaint.value = false;
  showMarkResolved.value = false;
}

function openWaitConfirm() {
  showWaitConfirm.value = true;
}

function onConfirmWait() {
  showWaitConfirm.value = false;
  emit('status-change', {
    statusKey: 'inDispute',
    action: 'waitResponse',
    orderId: props.row?.id,
    disputePhase: 'waiting',
  });
}

function onRefundOrder() {
  emit('status-change', {
    statusKey: 'cancelled',
    action: 'none',
    orderId: props.row?.id,
    cancelReason: 'notFulfilledOnTime',
  });
  showRefundSent.value = true;
}

function closeRefundSent() {
  showRefundSent.value = false;
}

function onRefundSentVisibility(open) {
  showRefundSent.value = Boolean(open);
}

watch(
  () => [props.modelValue, props.row?.id],
  ([open, id], previous) => {
    const wasOpen = previous?.[0];
    const previousId = previous?.[1];
    if (!open) {
      persistTracking();
      closeNestedPopups();
      leaveTrackingSubstep();
      return;
    }
    if (wasOpen && id === previousId) return;
    if (previousId && previousId !== id) {
      localRequirements.value = null;
    }
    if (wasOpen && previousId && previousId !== id) {
      trackingByOrder.value = {
        ...trackingByOrder.value,
        [previousId]: snapshotTracking(),
      };
    }
    closeNestedPopups();
    leaveTrackingSubstep();
    restoreTrackingForRow();
    if (props.initialSubstep === CPR_ORDER_SUBSTEP.addTracking) {
      engine.goToSubstep(CPR_ORDER_SUBSTEP.addTracking);
    }
    if (props.initialSubstep === CPR_ORDER_SUBSTEP.uploadClip) {
      engine.goToSubstep(CPR_ORDER_SUBSTEP.uploadClip);
    }
    if (props.initialSubstep === CPR_ORDER_SUBSTEP.editRequirements) {
      seedEditForm();
      engine.goToSubstep(CPR_ORDER_SUBSTEP.editRequirements);
    }
  },
);

watch(
  () => props.row?.tracking,
  (tracking) => {
    if (!props.modelValue || !tracking?.trackingSaved) return;
    if (engine.state.trackingSaved && engine.state.trackingMode === tracking.trackingMode) {
      if (tracking.trackingMode === 'screenshot' && tracking.screenshotUrl) {
        if (!engine.state.screenshotUrl) applyTrackingSnapshot(tracking);
      }
      return;
    }
    const id = props.row?.id;
    if (id) {
      trackingByOrder.value = {
        ...trackingByOrder.value,
        [id]: tracking,
      };
    }
    applyTrackingSnapshot(tracking);
  },
);

function openDeclineForm() {
  declineFormKey.value += 1;
  showDeclineOrder.value = true;
}

function onDeclineOrder() {
  showDeclineOrder.value = false;
  showDeclinedResult.value = true;
  emit('status-change', {
    statusKey: 'declined',
    action: 'none',
    orderId: props.row?.id,
  });
}

const icons = useCprSrcMap({
  close: 'x-close.svg',
  back: 'chevron-left.svg',
  edit: 'edit-05.svg',
  help: 'help-circle.svg',
  plus: 'plus-square.svg',
  check: 'check-circle-broken.svg',
  trash: 'chat-trash-03.svg',
  kinks: 'kinks-form-triangle.svg',
  clips: 'film-clips-header.svg',
  avatar: 'avatar-mangoes.png',
  calendar: 'calendar.svg',
  mail: 'mail-01.svg',
  markerPin: 'marker-pin-02.svg',
  truck: 'truck-01.svg',
  mark: 'mark.svg',
  copy: 'copy-05.svg',
  monitor: 'monitor-04.svg',
  decline: 'order-more-slash-circle-01.svg',
  block: 'order-more-user-x-02.svg',
  tracking: 'tracking-location.svg',
  upload: 'upload-cloud.svg',
  clock: 'clock-plus.svg',
  pay: 'credit-card-download.svg',
  edit02: 'edit-02.svg',
  send: 'send-01.svg',
  faceSad: 'face-sad.svg',
  hourglassAlert: 'hourglass-alert.svg',
  hourglassCyan: 'hourglass-cyan.svg',
  hourglassWait: 'hourglass-wait.svg',
  creditCard: 'credit-card-download.svg',
  film: 'order-type-film-02.svg',
  eye: 'eye.svg',
  messageAlert: 'message-alert-square-white.svg',
});

const actionIcons = computed(() => ({
  'tracking-location.svg': icons.value.tracking,
  'upload-cloud.svg': icons.value.upload,
  'clock-plus.svg': icons.value.clock,
  'credit-card-download.svg': icons.value.pay,
}));

const btnWrappers = [
  { target: 'wrapper1', addClass: '!contents' },
  { target: 'wrapper2', addClass: '!contents' },
];

const popupConfig = createDashboardSidebarSlideInConfig({
  from: 'right',
  offset: '0px',
  forceZIndex: 21000,
  shouldShowOverlay: false,
  shouldCloseOnOutsideClick: false,
  shouldLockBodyScroll: true,
  scrollable: true,
  verticalAlign: 'stretch',
  width: { '<768': '100%', default: '674px' },
  height: '100%',
  containerClass: 'min-h-full',
});

const flow = computed(() => (props.row?.flow === 'clips' ? 'clips' : 'kinks'));

const detailView = computed(() => {
  if (!props.row) return null;
  return getOrderDetailView(props.role, flow.value, props.row.statusKey, {
    disputePhase: props.row.disputePhase || '',
    cancelReason: props.row.cancelReason || '',
    disputeResolved: isDisputeResolved.value,
  });
});

/** Below 768, start processing pins request decline and CONFIRM ORDER to the bottom. */
const showMobileStartFooter = computed(() => (
  breakpoints.state.mobile && Boolean(detailView.value?.showConfirm)
));

const delayAlert = computed(() => {
  const kind = detailView.value?.delayAlert;
  if (!kind) return null;
  const isClips = flow.value === 'clips';
  if (kind === 'modelDecide') {
    return {
      variant: 'error',
      title: t('customRequest.copy.p186'),
      description: t(isClips ? 'customRequest.copy.p187' : 'customRequest.copy.p231'),
      icon: icons.value.faceSad,
      footer: '',
      showDecideActions: false,
      footerClass: 'text-[#bc1b06]',
    };
  }
  if (kind === 'modelWaiting') {
    return {
      variant: 'notice',
      title: t('customRequest.copy.p195'),
      description: t(isClips ? 'customRequest.copy.p196' : 'customRequest.copy.p635'),
      icon: icons.value.hourglassCyan,
      footer: '',
      showDecideActions: false,
      footerClass: 'text-[#0E7090]',
    };
  }
  if (kind === 'fanDecide') {
    return {
      variant: 'error',
      title: t(isClips ? 'customRequest.copy.p188' : 'customRequest.copy.p232'),
      description: t('customRequest.copy.p189'),
      icon: icons.value.faceSad,
      footer: t('customRequest.copy.p350'),
      showDecideActions: true,
      footerClass: 'text-[#bc1b06]',
    };
  }
  if (kind === 'fanWaiting') {
    // Clips wait (Figma 14:190312) — cyan/notice; kinks keep amber warning
    if (isClips) {
      return {
        variant: 'notice',
        title: t('customRequest.copy.p172'),
        description: t('customRequest.copy.p173'),
        icon: icons.value.hourglassCyan,
        footer: t('customRequest.copy.p348'),
        showDecideActions: false,
        footerClass: 'text-[#0E7090]',
      };
    }
    return {
      variant: 'warning',
      title: t('customRequest.copy.p172'),
      description: t('customRequest.copy.p215'),
      icon: icons.value.hourglassAlert,
      footer: t('customRequest.copy.p353'),
      showDecideActions: false,
      footerClass: 'text-[#bc1b06]',
    };
  }
  return null;
});

const primaryActionIcon = computed(() => actionIcons.value[detailView.value?.primaryIcon] || '');
const secondaryActionIcon = computed(() => actionIcons.value[detailView.value?.secondaryIcon] || '');

const flowLabel = computed(() => (
  flow.value === 'clips'
    ? t('customRequest.orders.filter.clips')
    : t('customRequest.orders.filter.kinks')
));

const flowTitleClass = computed(() => (
  flow.value === 'clips'
    ? 'text-[#3320C6] dark:text-[#5B49E2]'
    : 'text-[#FF6C5A] dark:text-[#FF6B59]'
));

const flowIcon = computed(() => (
  flow.value === 'clips' ? icons.value.clips : icons.value.kinks
));

const flowStripClass = computed(() => (
  flowVisual[flow.value]?.stripClass || flowVisual.kinks.stripClass
));

const steps = computed(() => {
  const viewState = detailView.value;
  return orderDetailSteps(flow.value).map((key, index) => ({
    label: t(`customRequest.copy.${key}`),
    hint: viewState?.hintIndex === index && viewState.hintKey
      ? t(`customRequest.copy.${viewState.hintKey}`)
      : '',
  }));
});

const pricingItems = computed(() => {
  const saved = savedRequirements.value;
  return [
    {
      label: t('customRequest.copy.p398'),
      value: saved?.deliveryLabel || t('customRequest.copy.p379'),
      price: saved?.deliveryPrice || t('customRequest.copy.p260'),
    },
    {
      label: t('customRequest.copy.p258'),
      value: t('customRequest.copy.p622'),
      price: saved?.clipPrice || t('customRequest.copy.p399'),
    },
    {
      label: t('customRequest.copy.p262'),
      value: t('customRequest.copy.p623'),
      price: saved?.specialPrice || t('customRequest.copy.p400'),
    },
    {
      label: t('customRequest.copy.p401'),
      value: t('customRequest.copy.p624'),
      price: saved?.shirtPrice || t('customRequest.copy.p402'),
    },
    {
      label: t('customRequest.copy.p268'),
      value: t('customRequest.copy.p625'),
      price: saved?.trouserPrice || t('customRequest.copy.p403'),
    },
  ];
});

const pricingAdjustment = computed(() => (
  savedRequirements.value
    ? formatAdjustment(savedRequirements.value.adjustment)
    : t('customRequest.copy.p242')
));

const pricingTotal = computed(() => (
  savedRequirements.value?.totalLabel || t('customRequest.copy.p243')
));
</script>

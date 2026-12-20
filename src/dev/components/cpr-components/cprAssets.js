import { computed } from 'vue';
import { useAssetUrl } from '@/composables/useAssetUrl.js';

/** CPR gallery files. Values are assetMap flags. Paths stay /dev/cdn/custom-request/. */
export const cprAssetFlags = {
  'accept-check.svg': 'customRequest.icon.acceptCheck',
  'alert-hexagon.svg': 'customRequest.icon.alertHexagon',
  'alert-square-orange.svg': 'customRequest.icon.alertSquareOrange',
  'alert-triangle.svg': 'customRequest.icon.alertTriangle',
  'arrow-left.svg': 'customRequest.icon.arrowLeft',
  'chevron-left.svg': 'customRequest.icon.arrowLeft',
  'arrow-up-right.svg': 'customRequest.icon.arrowUpRight',
  'avatar-mango.png': 'customRequest.image.avatarMango',
  'avatar-mangoes.png': 'customRequest.image.avatarMangoes',
  'block-from-close-x.svg': 'customRequest.icon.blockFromCloseX',
  'block-from-minus.svg': 'customRequest.icon.blockFromMinus',
  'block-from-save-check-disabled.svg': 'customRequest.icon.blockFromSaveCheckDisabled',
  'calendar.svg': 'customRequest.icon.calendar',
  'chat-alert-square.svg': 'customRequest.icon.chatAlertSquare',
  'chat-attachment-preview.png': 'customRequest.image.chatAttachmentPreview',
  'chat-avatar.png': 'customRequest.image.chatAvatar',
  'chat-face-smile-orange.svg': 'customRequest.icon.chatFaceSmileOrange',
  'chat-face-smile.svg': 'customRequest.icon.chatFaceSmile',
  'chat-handshake.svg': 'customRequest.icon.chatHandshake',
  'chat-headphones.svg': 'customRequest.icon.chatHeadphones',
  'chat-image-03-orange.svg': 'customRequest.icon.chatImage03Orange',
  'chat-image-03.svg': 'customRequest.icon.chatImage03',
  'chat-maximize-02.svg': 'customRequest.icon.chatMaximize02',
  'chat-message-alert.svg': 'customRequest.icon.chatMessageAlert',
  'chat-message-badge.svg': 'customRequest.icon.chatMessageBadge',
  'chat-send-03-muted.svg': 'customRequest.icon.chatSend03Muted',
  'chat-send-03.svg': 'customRequest.icon.chatSend03',
  'chat-shield-tick.svg': 'customRequest.icon.chatShieldTick',
  'chat-trash-03.svg': 'customRequest.icon.chatTrash03',
  'delete-clip.png': 'customRequest.icon.deleteClip',
  'check-badge.svg': 'customRequest.icon.checkBadge',
  'check-circle-broken.svg': 'customRequest.icon.checkCircleBroken',
  'check-circle.svg': 'customRequest.icon.checkCircle',
  'chevron-left.webp': 'customRequest.image.chevronLeft',
  'clock-plus.svg': 'customRequest.icon.clockPlus',
  'copy-05.svg': 'customRequest.icon.copy05',
  'credit-card-download.svg': 'customRequest.icon.creditCardDownload',
  'credit-card-up.svg': 'customRequest.icon.creditCardUp',
  'decline-x.svg': 'customRequest.icon.declineX',
  'edit-02.svg': 'customRequest.icon.edit02',
  'edit-05.svg': 'customRequest.icon.edit05',
  'expand-01.svg': 'customRequest.icon.expand01',
  'extend-time.svg': 'customRequest.icon.extendTime',
  'eye.svg': 'customRequest.icon.eye',
  'face-happy.svg': 'customRequest.icon.faceHappy',
  'face-sad-alert.svg': 'customRequest.icon.faceSadAlert',
  'face-sad.svg': 'customRequest.icon.faceSad',
  'file-02.svg': 'customRequest.icon.file02',
  'film-02.svg': 'customRequest.icon.film02',
  'film-clips-header.svg': 'customRequest.icon.filmClipsHeader',
  'help-circle.svg': 'customRequest.icon.helpCircle',
  'hourglass-alert.svg': 'customRequest.icon.hourglassAlert',
  'hourglass-badge.svg': 'customRequest.icon.hourglassBadge',
  'hourglass-cyan.svg': 'customRequest.icon.hourglassCyan',
  'hourglass-wait.svg': 'customRequest.icon.hourglassWait',
  'hourglass.svg': 'customRequest.icon.hourglass',
  'icon-more-vertical.svg': 'customRequest.icon.iconMoreVertical',
  'info-square.svg': 'customRequest.icon.infoSquare',
  'kinks-badge.svg': 'customRequest.icon.kinksBadge',
  'kinks-form-triangle.svg': 'customRequest.icon.kinksFormTriangle',
  'kinks-header-icon.svg': 'customRequest.icon.kinksHeaderIcon',
  'mail-01.svg': 'customRequest.icon.mail01',
  'mark.svg': 'customRequest.icon.mark',
  'marker-pin-02.svg': 'customRequest.icon.markerPin02',
  'message-alert-square-white.svg': 'customRequest.icon.messageAlertSquareWhite',
  'message-alert-square.svg': 'customRequest.icon.messageAlertSquare',
  'message-dots-circle.svg': 'customRequest.icon.messageDotsCircle',
  'minus-circle.svg': 'customRequest.icon.minusCircle',
  'monitor-04.svg': 'customRequest.icon.monitor04',
  'order-chat-alert.png': 'customRequest.image.orderChatAlert',
  'order-chat-dots.png': 'customRequest.image.orderChatDots',
  'order-more-annotation-alert.svg': 'customRequest.icon.orderMoreAnnotationAlert',
  'order-more-file-search-02.svg': 'customRequest.icon.orderMoreFileSearch02',
  'order-more-slash-circle-01.svg': 'customRequest.icon.orderMoreSlashCircle01',
  'order-more-user-x-02.svg': 'customRequest.icon.orderMoreUserX02',
  'order-more-vertical.png': 'customRequest.image.orderMoreVertical',
  'order-status-declined.png': 'customRequest.image.orderStatusDeclined',
  'order-status-in-dispute.png': 'customRequest.image.orderStatusInDispute',
  'order-status-reviewing.png': 'customRequest.image.orderStatusReviewing',
  'order-swipe-annotation-alert.svg': 'customRequest.icon.orderSwipeAnnotationAlert',
  'order-type-chevron-down.svg': 'customRequest.icon.orderTypeChevronDown',
  'order-type-clipboard.svg': 'customRequest.icon.orderTypeClipboard',
  'order-type-film-02.svg': 'customRequest.icon.orderTypeFilm02',
  'order-type-kinks.svg': 'customRequest.icon.orderTypeKinks',
  'plus-square-blue.svg': 'customRequest.icon.plusSquareBlue',
  'plus-square.svg': 'customRequest.icon.plusSquare',
  'report-avatar-demo.png': 'customRequest.image.reportAvatarDemo',
  'report-close.svg': 'customRequest.icon.reportClose',
  'report-online.svg': 'customRequest.icon.reportOnline',
  'report-send-cap-left.svg': 'customRequest.icon.reportSendCapLeft',
  'report-send-cap-right.svg': 'customRequest.icon.reportSendCapRight',
  'refresh-ccw-02.svg': 'customRequest.icon.refreshCcw02',
  'search-sm.svg': 'customRequest.icon.searchSm',
  'settings-02.svg': 'customRequest.icon.settings02',
  'send-01.svg': 'customRequest.icon.send01',
  'slash-circle-01.webp': 'customRequest.image.slashCircle01',
  'slash-circle-decline.webp': 'customRequest.image.slashCircleDecline',
  'stars-01.svg': 'customRequest.icon.stars01',
  'tracking-location.svg': 'customRequest.icon.trackingLocation',
  'tracking-screenshot-demo.png': 'customRequest.image.trackingScreenshotDemo',
  'truck-01.svg': 'customRequest.icon.truck01',
  'upload-cloud-01.svg': 'customRequest.icon.uploadCloud01',
  'upload-cloud.svg': 'customRequest.icon.uploadCloud',
  'upload-tick.svg': 'customRequest.icon.uploadTick',
  'user-02.svg': 'customRequest.icon.user02',
  'user-check-02.svg': 'customRequest.icon.userCheck02',
  'user-x-02.webp': 'customRequest.image.userX02',
  'verified-tick.svg': 'customRequest.icon.verifiedTick',
  'wallet-02.svg': 'customRequest.icon.wallet02',
  'x-close-badge.svg': 'customRequest.icon.xCloseBadge',
  'x-close-popup.svg': 'customRequest.icon.xClosePopup',
  'x-close.svg': 'customRequest.icon.xClose',
};

export function useCprAsset(fileName) {
  const flag = cprAssetFlags[fileName];
  if (!flag) {
    throw new Error(`Unknown CPR asset: ${fileName}`);
  }
  return useAssetUrl(flag);
}

export function useCprAssets(fileNames) {
  const urls = {};
  for (const fileName of fileNames) {
    urls[fileName] = useCprAsset(fileName).url;
  }
  return urls;
}

/** Read a resolved URL from the map returned by useCprAssets. Safe in templates. */
export function cprSrc(urls, fileName) {
  if (!fileName) return '';
  const entry = urls[fileName];
  if (entry && typeof entry === 'object' && 'value' in entry) return entry.value || '';
  return entry || '';
}

/** `{ key: fileName }` → computed `{ key: url }`. Call during setup. */
export function useCprSrcMap(fileMap) {
  const urls = useCprAssets(Object.values(fileMap));
  return computed(() => {
    const resolved = {};
    for (const [key, fileName] of Object.entries(fileMap)) {
      resolved[key] = cprSrc(urls, fileName);
    }
    return resolved;
  });
}

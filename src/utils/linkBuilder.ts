import { seedContent } from '../data/seedContent';

/**
 * iHerb紹介コード関連ユーティリティ
 * 将来referral URL形式が判明したらここを1箇所変更するだけでOK
 */
export function getIHerbReferralCode(): string {
  return seedContent.iherb.referralCode;
}

/**
 * iHerb商品URLを返す（現時点では通常URL）
 * 将来referralパラメータ形式が判明したらここで付与する
 */
export function buildIHerbUrl(baseUrl: string): string {
  // TODO: 公式referralパラメータ形式が判明したら以下のように変更
  // const code = getIHerbReferralCode();
  // return `${baseUrl}?rcode=${code}`;
  return baseUrl;
}

export function buildAmazonUrl(baseUrl: string): string {
  return baseUrl;
}

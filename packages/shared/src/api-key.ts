/**
 * MuiCV API Key（`mui_<32 位 base62>`）跨端格式常量与守卫。
 * website / api / extension 共用同一份，避免各端正则漂移。
 */

export const MUICV_API_KEY_PREFIX = 'mui_';

export const MUICV_API_KEY_BODY_LENGTH = 32;

export const MUICV_API_KEY_PATTERN = /^mui_[A-Za-z0-9]{32}$/;

/** 校验输入是否符合 muicv API Key 语法格式（不验证存在性或撤销状态）。 */
export function isMuicvApiKeyFormat(input: unknown): input is string {
  return typeof input === 'string' && MUICV_API_KEY_PATTERN.test(input);
}

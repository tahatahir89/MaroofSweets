import asyncHandler from "express-async-handler";

// Public, non-secret site configuration only.
// Real merchant credentials (JazzCash/Easypaisa keys) stay in backend env vars
// and are never returned by this endpoint.
export const getPublicSettings = asyncHandler(async (req, res) => {
  res.json({
    whatsappNumber: process.env.WHATSAPP_NUMBER || "",
    codEnabled: true,
    jazzcashEnabled: Boolean(process.env.JAZZCASH_MERCHANT_ID),
    easypaisaEnabled: Boolean(process.env.EASYPAISA_STORE_ID),
  });
});

// auth config for convex
export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN,
      applicationID: "convex", // this needs to match what we set in clerk
    },
  ],
};

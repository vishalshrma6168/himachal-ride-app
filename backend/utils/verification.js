exports.verifyDriverDocs = (d) => {
  if (!d.dl || !d.rc || !d.insurance) return false;
  if (!d.tyre_tread || !d.power_check) return false;
  return true;
};

const manifesting = {                                       // Creates a sample manifest object; each property describes this cargo shipment.
  containerId: 1,                                           // containerId identifies the cargo container and must be a positive integer.
  destination: "Monterey, California, USA",                 // destination is the place the cargo is going and must be non-empty text.
  weight: 831,                                              // weight is the numeric cargo weight.
  unit: "lb",                                               // unit says how to interpret weight; the requirements allow only "kg" or "lb".
  hazmat: false,                                            // hazmat is a boolean saying whether hazardous-material handling is needed.
};                                                          // Closes the sample manifest object.


const normalizeUnit = (manifest) => {                       // Defines the converter, but required name is normalizeUnits; const also prevents reassignment.
  let convertedWeight = manifest.weight;                    // Starts with the original weight so a kg weight can stay unchanged.

  if (manifest.unit === "lb") {                             // Only pound values enter the conversion branch.
    convertedWeight = manifest.weight * 0.45;               // Converts pounds approximately to kilograms using the required 0.45 multiplier.
  }                                                         // Closes the if block; for kg, convertedWeight remains the original weight.

  const newManifest = {                                     // Starts a new object so the input manifest itself is not changed.
    ...manifest,                                            // Copies all original properties into the new object (a shallow copy).
    weight: convertedWeight,                                // Overrides the copied weight with the original or converted weight.
    unit: "kg",                                             // Overrides the copied unit with kg, as the normalized result requires.
  };                                                        // Closes the new object literal.

  return newManifest;                                       // Returns the new manifest object to the caller.
};                                                          // Closes the normalizeUnit arrow function.


const validateManifest = (manifest) => {                    // Starts validation; const prevents reassignment, which the lab says tests need.
  const error = {};                                         // Creates a fresh object to collect missing or invalid property messages.
  if (!Object.hasOwn(manifest, "containerId")) {            // Checks whether containerId exists directly on this manifest object.
    error.containerId = "Missing";                          // Records Missing when containerId is not present.
  } else if (                                               // Checks the value only when containerId exists.
    !Number.isInteger(manifest.containerId) ||              // Rejects values that are not whole integers.
    manifest.containerId <= 0                               // Also rejects zero and negative IDs; together these checks require a positive integer.
  ) {                                                       // Opens the invalid-value branch for containerId.
    error.containerId = "invalid";                          // Records the error, but required spelling is "Invalid" with a capital I.
  }                                                         // Closes the containerId validation branch.

  if (!Object.hasOwn(manifest, "destination")) {            // Checks whether destination exists directly on the manifest object.
    error.destination = "Missing";                          // Records Missing when destination is absent.
  } else if (                                               // Checks the destination value only if the property exists.
    !typeof manifest.destination === "string" &&            // Bug: ! is applied before ===, so this comparison is always false for typeof results.
    manifest.trim() !== ""                                  // Bug: should trim manifest.destination; manifest itself has no trim method. Prior false condition skips this.
  ) {                                                       // Opens the invalid-destination branch, but the current condition cannot reach it.
    error.destination = "invalid";                          // Would record the error, but required spelling is "Invalid" with a capital I.
  }                                                         // Closes the destination validation branch.

  if (!Object.hasOwn(manifest, "weight")) {                 // Checks whether weight exists directly on the manifest object.
    error.weight = "Missing";                               // Records Missing when weight is absent.
  } else if (!manifest.weight > 0) {                        // Bug: ! runs first; negative values and numeric strings pass, while zero and NaN are flagged.
    error.weight = "invalid";                               // Records the error, but required spelling is "Invalid" with a capital I.
  }                                                         // Closes the weight validation branch.

  if (!Object.hasOwn(manifest, "unit")) {                   // Checks whether unit exists directly on the manifest object.
    error.unit = "Missing";                                 // Records Missing when unit is absent.
  } else if (!["kg", "lb"].includes(manifest.unit)) {       // Accepts exactly kg or lb; includes() returns false for any other value.
    error.unit = "invalid";                                 // Records the error, but required spelling is "Invalid" with a capital I.
  }
  if (!Object.hasOwn(manifest, "hazmat")) {                 // Checks whether hazmat exists directly on the manifest object.
    error.hazmat = "Missing";                               // Records Missing when hazmat is absent.
  } else if (typeof manifest.hazmat !== "boolean") {        // Checks that hazmat has the boolean type (both true and false are valid).
    error.hazmat = "invalid";                               // Records the error, but required spelling is "Invalid" with a capital I.
  }                                                         // Closes the hazmat validation branch.
  return error;                                             // Returns the new errors object; it is empty when no errors were added.
};                                                          // Closes the validateManifest arrow function.

const invalidManifest = {                                   // Creates a deliberately invalid example to pass to validateManifest().
  containerId: -5,                                          // Negative ID: should be marked Invalid.
  destination: "",                                          // Empty destination: should be marked Invalid, but the current destination check misses it.
  weight: -20,                                              // Negative weight: should be marked Invalid, but the current weight check misses it.
  unit: "ton",                                              // Unsupported unit: should be marked Invalid.
  hazmat: "yes",                                            // String instead of boolean: should be marked Invalid.
};                                                          // Closes the example object.

console.log(validateManifest(invalidManifest));             // Logs { containerId: "invalid", unit: "invalid", hazmat: "invalid" }; destination and weight are missed.

console.log(Object.hasOwn(manifesting, "unit"));            // Prints whether manifesting has its own unit property; this sample does, so it logs true.
console.log(validateManifest(manifesting));                 // Validates the sample manifest and prints the returned errors object (currently {}).

                                                            // Requirement gap: processManifest(manifest) is not implemented in this file.

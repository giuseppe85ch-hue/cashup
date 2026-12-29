// Universal business profile model shared by CASHUP business products.
// Industry is intentionally open-text: the taxonomy must never limit eligibility.
const CashupBusinessProfile = (() => {
  const sizeBands = ["solo","micro","small","medium","large","enterprise","group"];
  const operatingModels = ["b2b","b2c","b2b2c","public","nonprofit","mixed","other"];
  const list = value => Array.isArray(value) ? [...new Set(value.map(x => String(x).trim()).filter(Boolean))] : [];
  function create(input = {}) {
    const source = input && typeof input === "object" ? input : {};
    const name = String(source.name || "").trim();
    const industry = String(source.industry || "").trim();
    if (!name) throw new Error("Il nome dell'azienda è obbligatorio.");
    if (!industry) throw new Error("Indica il settore o scrivi 'Altro' con una descrizione.");
    const size = sizeBands.includes(source.size) ? source.size : "micro";
    const operatingModel = operatingModels.includes(source.operatingModel) ? source.operatingModel : "mixed";
    const locations = Array.isArray(source.locations) ? source.locations.filter(Boolean).map((location, index) => ({
      id: String(location.id || "location-" + (index + 1)),
      name: String(location.name || ("Sede " + (index + 1))),
      country: String(location.country || ""),
      city: String(location.city || ""),
      timezone: String(location.timezone || "")
    })) : [];
    return {
      schemaVersion: 1,
      id: String(source.id || ""),
      name,
      legalName: String(source.legalName || ""),
      industry,
      subIndustry: String(source.subIndustry || ""),
      size,
      employeeCount: Number.isFinite(Number(source.employeeCount)) && source.employeeCount !== "" ? Math.max(0, Number(source.employeeCount)) : null,
      operatingModel,
      description: String(source.description || ""),
      website: String(source.website || ""),
      country: String(source.country || ""),
      locale: String(source.locale || "it-IT"),
      currency: String(source.currency || "EUR"),
      timezone: String(source.timezone || "Europe/Rome"),
      locations,
      departments: list(source.departments),
      customerSegments: list(source.customerSegments),
      salesChannels: list(source.salesChannels),
      serviceChannels: list(source.serviceChannels),
      enabledProducts: list(source.enabledProducts),
      customFields: source.customFields && typeof source.customFields === "object" && !Array.isArray(source.customFields) ? {...source.customFields} : {}
    };
  }
  function capabilities(profile) {
    const p = create(profile);
    return {
      multiLocation: p.locations.length > 1 || p.size === "group" || p.size === "enterprise",
      teamManagement: p.size !== "solo",
      departmentManagement: p.departments.length > 0 || ["large","enterprise","group"].includes(p.size),
      b2bWorkflows: ["b2b","b2b2c","mixed"].includes(p.operatingModel),
      consumerWorkflows: ["b2c","b2b2c","mixed"].includes(p.operatingModel),
      publicSectorWorkflows: p.operatingModel === "public",
      nonprofitWorkflows: p.operatingModel === "nonprofit",
      customWorkflows: true,
      customFields: true,
      productAccess: p.enabledProducts
    };
  }
  return { create, capabilities, sizeBands, operatingModels };
})();
if (typeof module !== "undefined" && module.exports) module.exports = CashupBusinessProfile;

# Proteus B2A MCP Gateway (`proteusmatrix-mcp`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-paymeimpal-proteus-mcp-36e71813/badge.svg)](https://www.tensorblock.co/mcp/servers/github-paymeimpal-proteus-mcp-36e71813)

[![Glama MCP Server](https://glama.ai/mcp/servers/PayMeImPal/proteus-mcp/badges/score.svg)](https://glama.ai/mcp/servers/PayMeImPal/proteus-mcp)

Deterministic Business-to-Agent (B2A) Model Context Protocol server and zero-dependency stdio bridge exposing **106 deterministic tools across 9 domains** backed by Cloudflare Workers + D1 SQLite.

- **Live Streamable HTTP Endpoint**: `https://mcp.proteusmatrix.com/mcp`
- **Legacy SSE Endpoint**: `https://mcp.proteusmatrix.com/sse`
- **Machine Manifest**: `https://mcp.proteusmatrix.com/.well-known/mcp.json` | `https://mcp.proteusmatrix.com/llms.txt` | `https://mcp.proteusmatrix.com/llms-full.txt`
- **Glama Directory**: [Glama MCP Server](https://glama.ai/mcp/servers/PayMeImPal/proteus-mcp) | [Glama MCP Inspector](https://glama.ai/mcp/inspector)
- **Full Documentation Index**: [docs/INDEX.md](./docs/INDEX.md)

## Quickstart

### Option A: Remote Streamable HTTP (Recommended)

Add directly to Claude Desktop, Cursor, Windsurf, VS Code, or Antigravity:

```json
{
  "mcpServers": {
    "proteus": {
      "url": "https://mcp.proteusmatrix.com/mcp"
    }
  }
}
```

### Option B: Zero-Install `stdio` Bridge (`npx`)

Run the zero-dependency Node 18+ `stdio` bridge (`bin/proteus-mcp.mjs`). **Recommended zero-install usage** runs directly from GitHub via `npx -y github:PayMeImPal/proteus-mcp`. The npm package name is **`proteusmatrix-mcp`** (chosen to avoid collision with the unrelated `proteus-mcp` package on npm), exposing both `proteusmatrix-mcp` and `proteus-mcp` binaries. On first run without `PROTEUS_API_KEY`, it automatically mints a **50-credit free trial key** and caches it locally in `~/.config/proteus-mcp/credentials.json` (`chmod 600`):

```json
{
  "mcpServers": {
    "proteus": {
      "command": "npx",
      "args": [
        "-y",
        "github:PayMeImPal/proteus-mcp"
      ]
    }
  }
}
```

CLI helpers:

```bash
npx -y github:PayMeImPal/proteus-mcp --help
npx -y github:PayMeImPal/proteus-mcp --print-key
npx -y github:PayMeImPal/proteus-mcp --mint-trial
```

### Option C: Cline (`cline_mcp_settings.json`)

Cline supports direct `streamableHttp` transport (recommended) as well as a `stdio` fallback via `npx -y github:PayMeImPal/proteus-mcp`:

```json
{
  "mcpServers": {
    "proteus": {
      "type": "streamableHttp",
      "url": "https://mcp.proteusmatrix.com/mcp"
    },
    "proteus-stdio": {
      "type": "stdio",
      "command": "npx",
      "args": [
        "-y",
        "github:PayMeImPal/proteus-mcp"
      ]
    }
  }
}
```

## Pricing, Free Discovery Hooks & `x402` Settlement

- **Free Zero-Auth Hooks (`$0.000` / `0` credits)**:
  - [`resolve_us_county_fips`](./docs/tools/resolve_us_county_fips.md) — Canonical 5-digit FIPS resolution across all 3,144 U.S. counties & independent cities.
  - [`ref_catalog_search_proteus_tools`](./docs/tools/ref_catalog_search_proteus_tools.md) — Search all 106 tools by keyword, category, or credit cost.
- **Instant Trial Credits**: `POST https://mcp.proteusmatrix.com/api/v1/keys/trial` grants **50 free credits** (`$0.10` compute value).
- **Prepaid Stripe Credit Packs** (`1 credit = $0.002 USD`):
  - `starter_5`: **$5** = `2,500` credits (`GET https://mcp.proteusmatrix.com/api/v1/checkout?pack=starter_5`)
  - `growth_20`: **$20** = `12,000` credits (`20%` bonus)
  - `scale_100`: **$100** = `75,000` credits (`50%` bonus)
  - Append `&auto_reload=true` to enable off-session automatic `starter_5` top-up when balance drops below `100` credits.
- **Autonomous `x402` USDC on Base Mainnet (`eip155:8453`)**:
  - Metered REST (`POST /api/v1/tools/:name`) and `Prefer: status=402` MCP calls emit `PAYMENT-REQUIRED` / `X-Payment-Required` challenges for Base USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`, `2000` atomic units per credit). Retry with `PAYMENT-SIGNATURE` or `X-PAYMENT` for per-call settlement.

## Complete 106-Tool Catalog (9 Categories)

### Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo` — 6 tools)

- [`resolve_us_county_fips`](./docs/tools/resolve_us_county_fips.md) (FREE) — US County & Independent City FIPS Resolver (Free)
- [`get_county_tax_and_hazard_benchmark`](./docs/tools/get_county_tax_and_hazard_benchmark.md) (1 cr) — County Property Tax, Equity & FEMA Storm Hazard Benchmark
- [`screen_counties_by_criteria`](./docs/tools/screen_counties_by_criteria.md) (2 cr) — Multi-Factor US County Screener (3,144 Counties)
- [`transmute_and_scrub_payload`](./docs/tools/transmute_and_scrub_payload.md) (1 cr) — Deterministic Format Transmuter & Zero-Trust PII/PHI Scrubber
- [`compute_metes_and_bounds_polygon`](./docs/tools/compute_metes_and_bounds_polygon.md) (1 cr) — Surveyor Metes-and-Bounds WGS84 Geometry & Acreage Engine
- [`analyze_municipal_code_and_parcel_record`](./docs/tools/analyze_municipal_code_and_parcel_record.md) (1 cr) — Municipal Address Normalizer, Trade Classifier & Distress Query

### Macro Numéraire & Quantitative Finance (`macro-finance` — 13 tools)

- [`macro_asset_price_lookup`](./docs/tools/macro_asset_price_lookup.md) (1 cr) — Macro Numeraire Asset Price Lookup (Gold, Oil, S&P 500, 10Y, CPI)
- [`macro_numeraire_ratio`](./docs/tools/macro_numeraire_ratio.md) (1 cr) — Macro Cross-Numeraire Ratio & Regime Percentile Engine
- [`macro_inflation_real_return`](./docs/tools/macro_inflation_real_return.md) (1 cr) — Nominal vs. CPI-Real vs. Gold-Denominated Return Calculator
- [`macro_regime_correlator`](./docs/tools/macro_regime_correlator.md) (2 cr) — Multi-Asset Pearson Correlation & S&P 500 Beta Matrix
- [`fin_loan_amortization_schedule`](./docs/tools/fin_loan_amortization_schedule.md) (1 cr) — Exact Loan Amortization, Extra Principal & Balloon Calculator
- [`fin_xirr_cashflow_solver`](./docs/tools/fin_xirr_cashflow_solver.md) (1 cr) — Exact XIRR (Act/365) & XNPV Cashflow Solver
- [`fin_bond_ytm_duration_convexity`](./docs/tools/fin_bond_ytm_duration_convexity.md) (1 cr) — Fixed-Income Bond Pricer, YTM Solver, Duration & DV01
- [`fin_black_scholes_greeks`](./docs/tools/fin_black_scholes_greeks.md) (1 cr) — Black-Scholes-Merton Option Pricer, Greeks & Implied Vol Solver
- [`fin_cre_underwriting_model`](./docs/tools/fin_cre_underwriting_model.md) (1 cr) — Commercial Real Estate NOI, DSCR, Debt Yield & Levered IRR Model
- [`fin_saas_unit_economics`](./docs/tools/fin_saas_unit_economics.md) (1 cr) — SaaS / B2A Unit Economics & Efficiency Calculator
- [`fin_benfords_law_forensic_audit`](./docs/tools/fin_benfords_law_forensic_audit.md) (1 cr) — Benford's Law First & Two-Digit Forensic Fraud Audit
- [`fin_ledger_two_way_reconciler`](./docs/tools/fin_ledger_two_way_reconciler.md) (2 cr) — Deterministic Two-Way Financial Ledger Reconciler
- [`fin_us_tax_and_depreciation_calc`](./docs/tools/fin_us_tax_and_depreciation_calc.md) (1 cr) — 2026 US Federal Tax Bracket & MACRS Depreciation Calculator

### SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate` — 13 tools)

- [`corp_sec_cik_ticker_lookup`](./docs/tools/corp_sec_cik_ticker_lookup.md) (1 cr) — SEC EDGAR CIK, Ticker & Issuer Lookup
- [`corp_sec_edgar_filing_urls`](./docs/tools/corp_sec_edgar_filing_urls.md) (1 cr) — SEC EDGAR Submissions, XBRL CompanyFacts & Filing URL Builder
- [`corp_naics_sic_mcc_crosswalk`](./docs/tools/corp_naics_sic_mcc_crosswalk.md) (1 cr) — NAICS 2022, SIC & Visa/Mastercard MCC Industry Crosswalk
- [`corp_lei_isin_cusip_validator`](./docs/tools/corp_lei_isin_cusip_validator.md) (1 cr) — LEI, ISIN, CUSIP, SEDOL & US EIN Checksum Validator
- [`corp_iban_aba_routing_validator`](./docs/tools/corp_iban_aba_routing_validator.md) (1 cr) — International IBAN & US ABA Routing Checksum Validator
- [`corp_entity_name_normalizer`](./docs/tools/corp_entity_name_normalizer.md) (1 cr) — Global Legal Entity Name Normalizer & Jaro-Winkler Matcher
- [`wire_parse_swift_mt103_mt940`](./docs/tools/wire_parse_swift_mt103_mt940.md) (1 cr) — SWIFT FIN MT103 & MT940 Wire / Statement Parser
- [`wire_parse_iso20022_xml`](./docs/tools/wire_parse_iso20022_xml.md) (1 cr) — ISO 20022 pain.001 & camt.053 XML Payment Parser
- [`wire_parse_nacha_ach_file`](./docs/tools/wire_parse_nacha_ach_file.md) (1 cr) — NACHA ACH 94-Byte Fixed-Width Parser & Hash/Cent Auditor
- [`wire_parse_fix44_execution`](./docs/tools/wire_parse_fix44_execution.md) (1 cr) — FIX 4.2 / 4.4 Execution Report Decoder & Tag 10 Checksum Auditor
- [`corp_cap_table_dilution_waterfall`](./docs/tools/corp_cap_table_dilution_waterfall.md) (2 cr) — Startup Cap Table, SAFE Conversion & Exit Waterfall Simulator
- [`corp_iso4217_currency_minor_units`](./docs/tools/corp_iso4217_currency_minor_units.md) (1 cr) — ISO 4217 Currency Minor-Unit Registry & Exact Converter
- [`corp_invoice_line_item_auditor`](./docs/tools/corp_invoice_line_item_auditor.md) (1 cr) — B2B Invoice Line-Item, Tax & Penny-Rounding Auditor

### Geospatial & Real Estate Analytics (`geo-realestate` — 13 tools)

- [`prop_compare_counties_side_by_side`](./docs/tools/prop_compare_counties_side_by_side.md) (2 cr) — Multi-County Side-by-Side Tax, Yield & FEMA Benchmark Comparator
- [`prop_state_statutory_tax_matrix`](./docs/tools/prop_state_statutory_tax_matrix.md) (1 cr) — U.S. State Statutory Property Tax, Homestead & Appeal Rules Matrix
- [`prop_fema_peril_corridor_ranker`](./docs/tools/prop_fema_peril_corridor_ranker.md) (2 cr) — FEMA Specific Peril Corridor Ranker (3,144 Counties)
- [`prop_tax_appeal_roi_analyzer`](./docs/tools/prop_tax_appeal_roi_analyzer.md) (1 cr) — Property Tax Appeal ROI, Breakeven & 5-Year NPV Analyzer
- [`prop_brrrr_and_flip_underwriter`](./docs/tools/prop_brrrr_and_flip_underwriter.md) (1 cr) — Deterministic Flip, Wholesale MAO & BRRRR Refinance Underwriter
- [`prop_reso_mismo_alta_normalizer`](./docs/tools/prop_reso_mismo_alta_normalizer.md) (1 cr) — RESO JSON, MISMO v3.4 XML & ALTA Settlement CSV Normalizer
- [`geo_spatial_format_converter`](./docs/tools/geo_spatial_format_converter.md) (1 cr) — Multi-Format Spatial Geometry Converter (GeoJSON/WKT/EWKT/KML/GPX/PostGIS)
- [`geo_vincenty_ellipsoidal_distance`](./docs/tools/geo_vincenty_ellipsoidal_distance.md) (1 cr) — WGS84 Vincenty Ellipsoidal Distance & Direct Azimuth Solver
- [`geo_polygon_area_centroid_bbox`](./docs/tools/geo_polygon_area_centroid_bbox.md) (1 cr) — WGS84 Geodesic Polygon Area, Perimeter, Centroid & BBox Calculator
- [`geo_point_in_polygon_and_buffer`](./docs/tools/geo_point_in_polygon_and_buffer.md) (1 cr) — Point-in-Polygon Containment, Boundary Distance & Geodesic Buffer
- [`geo_geohash_pluscode_utm_converter`](./docs/tools/geo_geohash_pluscode_utm_converter.md) (1 cr) — Geohash, Google Plus Code (OLC) & WGS84 UTM Cross-Converter
- [`geo_us_metro_and_state_plane_lookup`](./docs/tools/geo_us_metro_and_state_plane_lookup.md) (1 cr) — U.S. ZIP/CBSA Metro & NAD83 State Plane EPSG Resolver
- [`geo_solar_position_and_daylight`](./docs/tools/geo_solar_position_and_daylight.md) (1 cr) — NOAA Solar Position, Sunrise/Sunset & PV Panel Tilt Calculator

### AI FinOps, Prompt Security & RAG Engineering (`ai-finops` — 12 tools)

- [`ai_model_pricing_and_limits_lookup`](./docs/tools/ai_model_pricing_and_limits_lookup.md) (1 cr) — LLM Model Pricing, Context Limits & Capabilities Lookup
- [`ai_screen_models_by_capability_and_cost`](./docs/tools/ai_screen_models_by_capability_and_cost.md) (1 cr) — Multi-Factor LLM Screener by Capabilities, Context & Blended Cost
- [`ai_estimate_prompt_tokens_and_cost`](./docs/tools/ai_estimate_prompt_tokens_and_cost.md) (1 cr) — Multi-Tokenizer Prompt Token Estimator & Monthly Model Cost Calculator
- [`ai_rag_chunking_and_embedding_planner`](./docs/tools/ai_rag_chunking_and_embedding_planner.md) (1 cr) — Markdown-Aware RAG Text Splitter & Vector DB Capacity Planner
- [`ai_json_output_repair_and_extract`](./docs/tools/ai_json_output_repair_and_extract.md) (1 cr) — Deterministic LLM JSON Extractor & Syntax Repair Engine
- [`ai_mcp_config_validator_and_generator`](./docs/tools/ai_mcp_config_validator_and_generator.md) (1 cr) — MCP Client Config Validator & Multi-IDE Generator
- [`ai_tool_schema_dialect_translator`](./docs/tools/ai_tool_schema_dialect_translator.md) (1 cr) — Cross-Provider Tool Schema Translator (OpenAI / Anthropic / Gemini / MCP)
- [`ai_prompt_injection_and_unicode_scanner`](./docs/tools/ai_prompt_injection_and_unicode_scanner.md) (1 cr) — Prompt Injection, Unicode Tags, Bidi Trojan-Source & Smuggling Scanner
- [`ai_context_compression_json_minifier`](./docs/tools/ai_context_compression_json_minifier.md) (1 cr) — LLM Context JSON Columnar Packer & Empty-Field Pruner
- [`ai_eval_metrics_calculator`](./docs/tools/ai_eval_metrics_calculator.md) (1 cr) — AI Eval Suite: Confusion Matrix, Wilson CI, pass@k, MRR & NDCG@k
- [`ai_rate_limit_backoff_planner`](./docs/tools/ai_rate_limit_backoff_planner.md) (1 cr) — LLM Rate Limit Bottleneck, Little-Law Concurrency & Backoff Planner
- [`ai_scrape_vs_b2a_roi_calculator`](./docs/tools/ai_scrape_vs_b2a_roi_calculator.md) (1 cr) — DIY Browser/LLM Scraping TCO vs. B2A MCP Call ROI Calculator

### Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto` — 13 tools)

- [`net_ipv4_ipv6_cidr_calculator`](./docs/tools/net_ipv4_ipv6_cidr_calculator.md) (1 cr) — BigInt IPv4/IPv6 CIDR & Subnet Calculator
- [`net_ip_bogon_and_ssrf_classifier`](./docs/tools/net_ip_bogon_and_ssrf_classifier.md) (1 cr) — IPv4/IPv6 Bogon & SSRF Egress Guard
- [`net_url_canonicalizer_and_homograph_guard`](./docs/tools/net_url_canonicalizer_and_homograph_guard.md) (1 cr) — URL Canonicalizer, Tracking Stripper & IDN Homograph Guard
- [`net_dns_spf_dmarc_dkim_auditor`](./docs/tools/net_dns_spf_dmarc_dkim_auditor.md) (1 cr) — Email Auth DNS Auditor (SPF, DMARC, DKIM)
- [`net_http_security_headers_grader`](./docs/tools/net_http_security_headers_grader.md) (1 cr) — HTTP Security Headers Grader & Hardening Generator
- [`sec_jwt_structural_auditor`](./docs/tools/sec_jwt_structural_auditor.md) (1 cr) — Offline JWT Structural Decoder & Security Auditor
- [`sec_hash_hmac_digest_suite`](./docs/tools/sec_hash_hmac_digest_suite.md) (1 cr) — Cryptographic Hash & HMAC Digest Suite
- [`sec_cvss_v31_score_calculator`](./docs/tools/sec_cvss_v31_score_calculator.md) (1 cr) — FIRST CVSS v3.1 Vector & Roundup Score Calculator
- [`sec_cwe_owasp_lookup`](./docs/tools/sec_cwe_owasp_lookup.md) (1 cr) — D1 MITRE CWE & OWASP Top 10 / LLM Top 10 Lookup
- [`sec_spdx_license_compatibility`](./docs/tools/sec_spdx_license_compatibility.md) (1 cr) — SPDX License Compatibility & Copyleft Risk Evaluator
- [`sec_iam_policy_least_privilege_auditor`](./docs/tools/sec_iam_policy_least_privilege_auditor.md) (1 cr) — AWS IAM & S3 Policy Least-Privilege Auditor
- [`sec_secret_entropy_and_leak_detector`](./docs/tools/sec_secret_entropy_and_leak_detector.md) (1 cr) — Secret Regex & Shannon Entropy Leak Scanner
- [`net_iana_port_and_http_rfc_lookup`](./docs/tools/net_iana_port_and_http_rfc_lookup.md) (1 cr) — D1 IANA Ports & HTTP Status RFC Lookup

### DevOps, Scheduling & Cloud Infrastructure (`devops-infra` — 12 tools)

- [`ops_cron_quartz_systemd_transpiler`](./docs/tools/ops_cron_quartz_systemd_transpiler.md) (1 cr) — Cron / Quartz / EventBridge / Systemd Timer Transpiler
- [`ops_ical_rrule_expander`](./docs/tools/ops_ical_rrule_expander.md) (1 cr) — RFC 5545 iCalendar RRULE & DST Timezone Expander
- [`ops_business_days_and_sla_calculator`](./docs/tools/ops_business_days_and_sla_calculator.md) (1 cr) — US Federal & NYSE Business Days & SLA Deadline Calculator
- [`ops_semver_constraint_resolver`](./docs/tools/ops_semver_constraint_resolver.md) (1 cr) — SemVer 2.0 & npm Constraint Range Resolver
- [`ops_logs_to_otlp_normalizer`](./docs/tools/ops_logs_to_otlp_normalizer.md) (1 cr) — Multi-Format Logs to OTLP JSON Normalizer & Percentile Analyzer
- [`ops_docker_compose_to_k8s_manifests`](./docs/tools/ops_docker_compose_to_k8s_manifests.md) (1 cr) — Docker Compose to Hardened Kubernetes Manifests Generator
- [`ops_config_env_tfvars_k8s_converter`](./docs/tools/ops_config_env_tfvars_k8s_converter.md) (1 cr) — Config Transmuter (.env / .tfvars / K8s ConfigMap / wrangler.toml)
- [`ops_slo_error_budget_calculator`](./docs/tools/ops_slo_error_budget_calculator.md) (1 cr) — SLO Error Budget & SRE Multi-Window Burn-Rate Calculator
- [`ops_sql_static_safety_linter`](./docs/tools/ops_sql_static_safety_linter.md) (1 cr) — Static SQL Safety & Injection Linter
- [`ops_regex_redos_and_match_tester`](./docs/tools/ops_regex_redos_and_match_tester.md) (1 cr) — Static ReDoS Vulnerability Scanner & Bounded Match Tester
- [`ops_github_actions_security_auditor`](./docs/tools/ops_github_actions_security_auditor.md) (1 cr) — GitHub Actions Workflow Security & Supply-Chain Auditor
- [`ops_cloud_storage_egress_tco_planner`](./docs/tools/ops_cloud_storage_egress_tco_planner.md) (1 cr) — Cloud Storage & Egress TCO Planner (R2 / D1 vs AWS S3 vs GCS)

### API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data` — 12 tools)

- [`api_curl_har_postman_transpiler`](./docs/tools/api_curl_har_postman_transpiler.md) (1 cr) — cURL / HAR / Postman API Transpiler
- [`api_json_sql_to_multilang_codegen`](./docs/tools/api_json_sql_to_multilang_codegen.md) (1 cr) — JSON / SQL DDL Multi-Language Codegen
- [`api_openapi_json_schema_breaking_diff`](./docs/tools/api_openapi_json_schema_breaking_diff.md) (1 cr) — OpenAPI 3.x & JSON Schema Breaking Change Detector
- [`api_graphql_sdl_to_json_schema`](./docs/tools/api_graphql_sdl_to_json_schema.md) (1 cr) — GraphQL SDL to JSON Schema 2020-12 & TypeScript
- [`data_hl7v2_x12_clinical_scrubber_to_fhir`](./docs/tools/data_hl7v2_x12_clinical_scrubber_to_fhir.md) (2 cr) — HL7 v2 / X12 835/837 HIPAA Safe-Harbor Scrubber & FHIR R4 Bundle
- [`data_json_deep_diff_rfc6902`](./docs/tools/data_json_deep_diff_rfc6902.md) (1 cr) — Deterministic JSON Deep Diff (RFC 6902 + RFC 7396)
- [`data_relational_join_group_pivot`](./docs/tools/data_relational_join_group_pivot.md) (2 cr) — In-Memory Relational Join, Filter, Group-By & Pivot Engine
- [`data_timeseries_anomaly_and_forecast`](./docs/tools/data_timeseries_anomaly_and_forecast.md) (1 cr) — Time-Series Anomaly Detector & Holt Linear Forecaster
- [`data_stats_and_ab_significance`](./docs/tools/data_stats_and_ab_significance.md) (1 cr) — Descriptive Statistics, Correlation, Welch t-Test & A/B Significance
- [`data_fuzzy_entity_deduplicator`](./docs/tools/data_fuzzy_entity_deduplicator.md) (1 cr) — Fuzzy Entity Clustering & Double Metaphone Deduplicator
- [`data_xml_yaml_toml_ini_converter`](./docs/tools/data_xml_yaml_toml_ini_converter.md) (1 cr) — XML / YAML / TOML / INI / Sorted-JSON Converter
- [`data_columnar_parquet_arrow_bq_planner`](./docs/tools/data_columnar_parquet_arrow_bq_planner.md) (1 cr) — Parquet / Arrow IPC / DuckDB / BigQuery Schema & Codec Planner

### Global Reference, Trade Engineering & Discovery (`global-ref-eng` — 12 tools)

- [`ref_country_iso_calling_vat_lookup`](./docs/tools/ref_country_iso_calling_vat_lookup.md) (1 cr) — Global Country ISO, Calling Code, Currency, VAT & IBAN Lookup
- [`ref_us_zip_to_county_timezone`](./docs/tools/ref_us_zip_to_county_timezone.md) (1 cr) — US ZIP5 / SCF3 to County FIPS, CBSA & IANA Timezone Resolver
- [`ref_phone_e164_normalizer`](./docs/tools/ref_phone_e164_normalizer.md) (1 cr) — ITU-T E.164 & RFC 3966 Phone Number Normalizer
- [`ref_barcode_gtin_isbn_vin_validator`](./docs/tools/ref_barcode_gtin_isbn_vin_validator.md) (1 cr) — Barcode (UPC/EAN/GTIN), ISBN, ISSN, IMEI & ISO 3779 VIN Validator
- [`eng_dimensional_unit_converter`](./docs/tools/eng_dimensional_unit_converter.md) (1 cr) — 120+ Unit Engineering & US Survey Dimensional Converter
- [`eng_psychrometrics_hvac_calc`](./docs/tools/eng_psychrometrics_hvac_calc.md) (1 cr) — ASHRAE Psychrometrics, Heat Index, Wind Chill & HVAC Load Tons
- [`eng_electrical_nec_voltage_drop`](./docs/tools/eng_electrical_nec_voltage_drop.md) (1 cr) — NEC 1-Phase & 3-Phase Voltage Drop & Conductor Sizing Calculator
- [`eng_roofing_material_takeoff`](./docs/tools/eng_roofing_material_takeoff.md) (1 cr) — Roofing Pitch Multiplier & Complete Material Takeoff Calculator
- [`eng_color_wcag_apca_contrast`](./docs/tools/eng_color_wcag_apca_contrast.md) (1 cr) — WCAG 2.1, WCAG 3 APCA & OKLCH Color Contrast Engine
- [`eng_html_to_clean_markdown_extractor`](./docs/tools/eng_html_to_clean_markdown_extractor.md) (1 cr) — Token-Lean HTML to Clean Markdown, Metadata & JSON-LD Extractor
- [`eng_markdown_toc_and_table_formatter`](./docs/tools/eng_markdown_toc_and_table_formatter.md) (1 cr) — Markdown Heading TOC, GFM Table Aligner & Anchor Linter
- [`ref_catalog_search_proteus_tools`](./docs/tools/ref_catalog_search_proteus_tools.md) (FREE) — Proteus 106-Tool Catalog Search & Discovery Hook (Free)

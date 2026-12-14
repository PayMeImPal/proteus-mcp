# Proteus B2A MCP Tool Index (106 Deterministic Tools)

- **MCP Streamable HTTP**: `https://mcp.proteusmatrix.com/mcp`
- **Legacy SSE**: `https://mcp.proteusmatrix.com/sse`
- **Discovery Manifest**: `https://mcp.proteusmatrix.com/.well-known/mcp.json`
- **Zero-Install Stdio Bridge**: `npx -y proteusmatrix-mcp` (GitHub fallback: `npx -y github:PayMeImPal/proteus-mcp`)
- **Unit Economics**: `1 credit = $0.002 USD` | Base Mainnet `x402` USDC (`eip155:8453`) | Free hooks: `resolve_us_county_fips`, `ref_catalog_search_proteus_tools`

## Core U.S. Property, FEMA Hazard & Surveying (`core-property-geo` — 6 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `resolve_us_county_fips` | FREE | US County & Independent City FIPS Resolver (Free) | [docs/tools/resolve_us_county_fips.md](./tools/resolve_us_county_fips.md) |
| `get_county_tax_and_hazard_benchmark` | 1 cr ($0.002) | County Property Tax, Equity & FEMA Storm Hazard Benchmark | [docs/tools/get_county_tax_and_hazard_benchmark.md](./tools/get_county_tax_and_hazard_benchmark.md) |
| `screen_counties_by_criteria` | 2 cr ($0.004) | Multi-Factor US County Screener (3,144 Counties) | [docs/tools/screen_counties_by_criteria.md](./tools/screen_counties_by_criteria.md) |
| `transmute_and_scrub_payload` | 1 cr ($0.002) | Deterministic Format Transmuter & Zero-Trust PII/PHI Scrubber | [docs/tools/transmute_and_scrub_payload.md](./tools/transmute_and_scrub_payload.md) |
| `compute_metes_and_bounds_polygon` | 1 cr ($0.002) | Surveyor Metes-and-Bounds WGS84 Geometry & Acreage Engine | [docs/tools/compute_metes_and_bounds_polygon.md](./tools/compute_metes_and_bounds_polygon.md) |
| `analyze_municipal_code_and_parcel_record` | 1 cr ($0.002) | Municipal Address Normalizer, Trade Classifier & Distress Query | [docs/tools/analyze_municipal_code_and_parcel_record.md](./tools/analyze_municipal_code_and_parcel_record.md) |

## Macro Numéraire & Quantitative Finance (`macro-finance` — 13 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `macro_asset_price_lookup` | 1 cr ($0.002) | Macro Numeraire Asset Price Lookup (Gold, Oil, S&P 500, 10Y, CPI) | [docs/tools/macro_asset_price_lookup.md](./tools/macro_asset_price_lookup.md) |
| `macro_numeraire_ratio` | 1 cr ($0.002) | Macro Cross-Numeraire Ratio & Regime Percentile Engine | [docs/tools/macro_numeraire_ratio.md](./tools/macro_numeraire_ratio.md) |
| `macro_inflation_real_return` | 1 cr ($0.002) | Nominal vs. CPI-Real vs. Gold-Denominated Return Calculator | [docs/tools/macro_inflation_real_return.md](./tools/macro_inflation_real_return.md) |
| `macro_regime_correlator` | 2 cr ($0.004) | Multi-Asset Pearson Correlation & S&P 500 Beta Matrix | [docs/tools/macro_regime_correlator.md](./tools/macro_regime_correlator.md) |
| `fin_loan_amortization_schedule` | 1 cr ($0.002) | Exact Loan Amortization, Extra Principal & Balloon Calculator | [docs/tools/fin_loan_amortization_schedule.md](./tools/fin_loan_amortization_schedule.md) |
| `fin_xirr_cashflow_solver` | 1 cr ($0.002) | Exact XIRR (Act/365) & XNPV Cashflow Solver | [docs/tools/fin_xirr_cashflow_solver.md](./tools/fin_xirr_cashflow_solver.md) |
| `fin_bond_ytm_duration_convexity` | 1 cr ($0.002) | Fixed-Income Bond Pricer, YTM Solver, Duration & DV01 | [docs/tools/fin_bond_ytm_duration_convexity.md](./tools/fin_bond_ytm_duration_convexity.md) |
| `fin_black_scholes_greeks` | 1 cr ($0.002) | Black-Scholes-Merton Option Pricer, Greeks & Implied Vol Solver | [docs/tools/fin_black_scholes_greeks.md](./tools/fin_black_scholes_greeks.md) |
| `fin_cre_underwriting_model` | 1 cr ($0.002) | Commercial Real Estate NOI, DSCR, Debt Yield & Levered IRR Model | [docs/tools/fin_cre_underwriting_model.md](./tools/fin_cre_underwriting_model.md) |
| `fin_saas_unit_economics` | 1 cr ($0.002) | SaaS / B2A Unit Economics & Efficiency Calculator | [docs/tools/fin_saas_unit_economics.md](./tools/fin_saas_unit_economics.md) |
| `fin_benfords_law_forensic_audit` | 1 cr ($0.002) | Benford's Law First & Two-Digit Forensic Fraud Audit | [docs/tools/fin_benfords_law_forensic_audit.md](./tools/fin_benfords_law_forensic_audit.md) |
| `fin_ledger_two_way_reconciler` | 2 cr ($0.004) | Deterministic Two-Way Financial Ledger Reconciler | [docs/tools/fin_ledger_two_way_reconciler.md](./tools/fin_ledger_two_way_reconciler.md) |
| `fin_us_tax_and_depreciation_calc` | 1 cr ($0.002) | 2026 US Federal Tax Bracket & MACRS Depreciation Calculator | [docs/tools/fin_us_tax_and_depreciation_calc.md](./tools/fin_us_tax_and_depreciation_calc.md) |

## SEC EDGAR, Corporate Registry & Payment Rails (`sec-corporate` — 13 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `corp_sec_cik_ticker_lookup` | 1 cr ($0.002) | SEC EDGAR CIK, Ticker & Issuer Lookup | [docs/tools/corp_sec_cik_ticker_lookup.md](./tools/corp_sec_cik_ticker_lookup.md) |
| `corp_sec_edgar_filing_urls` | 1 cr ($0.002) | SEC EDGAR Submissions, XBRL CompanyFacts & Filing URL Builder | [docs/tools/corp_sec_edgar_filing_urls.md](./tools/corp_sec_edgar_filing_urls.md) |
| `corp_naics_sic_mcc_crosswalk` | 1 cr ($0.002) | NAICS 2022, SIC & Visa/Mastercard MCC Industry Crosswalk | [docs/tools/corp_naics_sic_mcc_crosswalk.md](./tools/corp_naics_sic_mcc_crosswalk.md) |
| `corp_lei_isin_cusip_validator` | 1 cr ($0.002) | LEI, ISIN, CUSIP, SEDOL & US EIN Checksum Validator | [docs/tools/corp_lei_isin_cusip_validator.md](./tools/corp_lei_isin_cusip_validator.md) |
| `corp_iban_aba_routing_validator` | 1 cr ($0.002) | International IBAN & US ABA Routing Checksum Validator | [docs/tools/corp_iban_aba_routing_validator.md](./tools/corp_iban_aba_routing_validator.md) |
| `corp_entity_name_normalizer` | 1 cr ($0.002) | Global Legal Entity Name Normalizer & Jaro-Winkler Matcher | [docs/tools/corp_entity_name_normalizer.md](./tools/corp_entity_name_normalizer.md) |
| `wire_parse_swift_mt103_mt940` | 1 cr ($0.002) | SWIFT FIN MT103 & MT940 Wire / Statement Parser | [docs/tools/wire_parse_swift_mt103_mt940.md](./tools/wire_parse_swift_mt103_mt940.md) |
| `wire_parse_iso20022_xml` | 1 cr ($0.002) | ISO 20022 pain.001 & camt.053 XML Payment Parser | [docs/tools/wire_parse_iso20022_xml.md](./tools/wire_parse_iso20022_xml.md) |
| `wire_parse_nacha_ach_file` | 1 cr ($0.002) | NACHA ACH 94-Byte Fixed-Width Parser & Hash/Cent Auditor | [docs/tools/wire_parse_nacha_ach_file.md](./tools/wire_parse_nacha_ach_file.md) |
| `wire_parse_fix44_execution` | 1 cr ($0.002) | FIX 4.2 / 4.4 Execution Report Decoder & Tag 10 Checksum Auditor | [docs/tools/wire_parse_fix44_execution.md](./tools/wire_parse_fix44_execution.md) |
| `corp_cap_table_dilution_waterfall` | 2 cr ($0.004) | Startup Cap Table, SAFE Conversion & Exit Waterfall Simulator | [docs/tools/corp_cap_table_dilution_waterfall.md](./tools/corp_cap_table_dilution_waterfall.md) |
| `corp_iso4217_currency_minor_units` | 1 cr ($0.002) | ISO 4217 Currency Minor-Unit Registry & Exact Converter | [docs/tools/corp_iso4217_currency_minor_units.md](./tools/corp_iso4217_currency_minor_units.md) |
| `corp_invoice_line_item_auditor` | 1 cr ($0.002) | B2B Invoice Line-Item, Tax & Penny-Rounding Auditor | [docs/tools/corp_invoice_line_item_auditor.md](./tools/corp_invoice_line_item_auditor.md) |

## Geospatial & Real Estate Analytics (`geo-realestate` — 13 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `prop_compare_counties_side_by_side` | 2 cr ($0.004) | Multi-County Side-by-Side Tax, Yield & FEMA Benchmark Comparator | [docs/tools/prop_compare_counties_side_by_side.md](./tools/prop_compare_counties_side_by_side.md) |
| `prop_state_statutory_tax_matrix` | 1 cr ($0.002) | U.S. State Statutory Property Tax, Homestead & Appeal Rules Matrix | [docs/tools/prop_state_statutory_tax_matrix.md](./tools/prop_state_statutory_tax_matrix.md) |
| `prop_fema_peril_corridor_ranker` | 2 cr ($0.004) | FEMA Specific Peril Corridor Ranker (3,144 Counties) | [docs/tools/prop_fema_peril_corridor_ranker.md](./tools/prop_fema_peril_corridor_ranker.md) |
| `prop_tax_appeal_roi_analyzer` | 1 cr ($0.002) | Property Tax Appeal ROI, Breakeven & 5-Year NPV Analyzer | [docs/tools/prop_tax_appeal_roi_analyzer.md](./tools/prop_tax_appeal_roi_analyzer.md) |
| `prop_brrrr_and_flip_underwriter` | 1 cr ($0.002) | Deterministic Flip, Wholesale MAO & BRRRR Refinance Underwriter | [docs/tools/prop_brrrr_and_flip_underwriter.md](./tools/prop_brrrr_and_flip_underwriter.md) |
| `prop_reso_mismo_alta_normalizer` | 1 cr ($0.002) | RESO JSON, MISMO v3.4 XML & ALTA Settlement CSV Normalizer | [docs/tools/prop_reso_mismo_alta_normalizer.md](./tools/prop_reso_mismo_alta_normalizer.md) |
| `geo_spatial_format_converter` | 1 cr ($0.002) | Multi-Format Spatial Geometry Converter (GeoJSON/WKT/EWKT/KML/GPX/PostGIS) | [docs/tools/geo_spatial_format_converter.md](./tools/geo_spatial_format_converter.md) |
| `geo_vincenty_ellipsoidal_distance` | 1 cr ($0.002) | WGS84 Vincenty Ellipsoidal Distance & Direct Azimuth Solver | [docs/tools/geo_vincenty_ellipsoidal_distance.md](./tools/geo_vincenty_ellipsoidal_distance.md) |
| `geo_polygon_area_centroid_bbox` | 1 cr ($0.002) | WGS84 Geodesic Polygon Area, Perimeter, Centroid & BBox Calculator | [docs/tools/geo_polygon_area_centroid_bbox.md](./tools/geo_polygon_area_centroid_bbox.md) |
| `geo_point_in_polygon_and_buffer` | 1 cr ($0.002) | Point-in-Polygon Containment, Boundary Distance & Geodesic Buffer | [docs/tools/geo_point_in_polygon_and_buffer.md](./tools/geo_point_in_polygon_and_buffer.md) |
| `geo_geohash_pluscode_utm_converter` | 1 cr ($0.002) | Geohash, Google Plus Code (OLC) & WGS84 UTM Cross-Converter | [docs/tools/geo_geohash_pluscode_utm_converter.md](./tools/geo_geohash_pluscode_utm_converter.md) |
| `geo_us_metro_and_state_plane_lookup` | 1 cr ($0.002) | U.S. ZIP/CBSA Metro & NAD83 State Plane EPSG Resolver | [docs/tools/geo_us_metro_and_state_plane_lookup.md](./tools/geo_us_metro_and_state_plane_lookup.md) |
| `geo_solar_position_and_daylight` | 1 cr ($0.002) | NOAA Solar Position, Sunrise/Sunset & PV Panel Tilt Calculator | [docs/tools/geo_solar_position_and_daylight.md](./tools/geo_solar_position_and_daylight.md) |

## AI FinOps, Prompt Security & RAG Engineering (`ai-finops` — 12 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `ai_model_pricing_and_limits_lookup` | 1 cr ($0.002) | LLM Model Pricing, Context Limits & Capabilities Lookup | [docs/tools/ai_model_pricing_and_limits_lookup.md](./tools/ai_model_pricing_and_limits_lookup.md) |
| `ai_screen_models_by_capability_and_cost` | 1 cr ($0.002) | Multi-Factor LLM Screener by Capabilities, Context & Blended Cost | [docs/tools/ai_screen_models_by_capability_and_cost.md](./tools/ai_screen_models_by_capability_and_cost.md) |
| `ai_estimate_prompt_tokens_and_cost` | 1 cr ($0.002) | Multi-Tokenizer Prompt Token Estimator & Monthly Model Cost Calculator | [docs/tools/ai_estimate_prompt_tokens_and_cost.md](./tools/ai_estimate_prompt_tokens_and_cost.md) |
| `ai_rag_chunking_and_embedding_planner` | 1 cr ($0.002) | Markdown-Aware RAG Text Splitter & Vector DB Capacity Planner | [docs/tools/ai_rag_chunking_and_embedding_planner.md](./tools/ai_rag_chunking_and_embedding_planner.md) |
| `ai_json_output_repair_and_extract` | 1 cr ($0.002) | Deterministic LLM JSON Extractor & Syntax Repair Engine | [docs/tools/ai_json_output_repair_and_extract.md](./tools/ai_json_output_repair_and_extract.md) |
| `ai_mcp_config_validator_and_generator` | 1 cr ($0.002) | MCP Client Config Validator & Multi-IDE Generator | [docs/tools/ai_mcp_config_validator_and_generator.md](./tools/ai_mcp_config_validator_and_generator.md) |
| `ai_tool_schema_dialect_translator` | 1 cr ($0.002) | Cross-Provider Tool Schema Translator (OpenAI / Anthropic / Gemini / MCP) | [docs/tools/ai_tool_schema_dialect_translator.md](./tools/ai_tool_schema_dialect_translator.md) |
| `ai_prompt_injection_and_unicode_scanner` | 1 cr ($0.002) | Prompt Injection, Unicode Tags, Bidi Trojan-Source & Smuggling Scanner | [docs/tools/ai_prompt_injection_and_unicode_scanner.md](./tools/ai_prompt_injection_and_unicode_scanner.md) |
| `ai_context_compression_json_minifier` | 1 cr ($0.002) | LLM Context JSON Columnar Packer & Empty-Field Pruner | [docs/tools/ai_context_compression_json_minifier.md](./tools/ai_context_compression_json_minifier.md) |
| `ai_eval_metrics_calculator` | 1 cr ($0.002) | AI Eval Suite: Confusion Matrix, Wilson CI, pass@k, MRR & NDCG@k | [docs/tools/ai_eval_metrics_calculator.md](./tools/ai_eval_metrics_calculator.md) |
| `ai_rate_limit_backoff_planner` | 1 cr ($0.002) | LLM Rate Limit Bottleneck, Little-Law Concurrency & Backoff Planner | [docs/tools/ai_rate_limit_backoff_planner.md](./tools/ai_rate_limit_backoff_planner.md) |
| `ai_scrape_vs_b2a_roi_calculator` | 1 cr ($0.002) | DIY Browser/LLM Scraping TCO vs. B2A MCP Call ROI Calculator | [docs/tools/ai_scrape_vs_b2a_roi_calculator.md](./tools/ai_scrape_vs_b2a_roi_calculator.md) |

## Cybersecurity, Network Diagnostics & Cryptography (`sec-net-crypto` — 13 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `net_ipv4_ipv6_cidr_calculator` | 1 cr ($0.002) | BigInt IPv4/IPv6 CIDR & Subnet Calculator | [docs/tools/net_ipv4_ipv6_cidr_calculator.md](./tools/net_ipv4_ipv6_cidr_calculator.md) |
| `net_ip_bogon_and_ssrf_classifier` | 1 cr ($0.002) | IPv4/IPv6 Bogon & SSRF Egress Guard | [docs/tools/net_ip_bogon_and_ssrf_classifier.md](./tools/net_ip_bogon_and_ssrf_classifier.md) |
| `net_url_canonicalizer_and_homograph_guard` | 1 cr ($0.002) | URL Canonicalizer, Tracking Stripper & IDN Homograph Guard | [docs/tools/net_url_canonicalizer_and_homograph_guard.md](./tools/net_url_canonicalizer_and_homograph_guard.md) |
| `net_dns_spf_dmarc_dkim_auditor` | 1 cr ($0.002) | Email Auth DNS Auditor (SPF, DMARC, DKIM) | [docs/tools/net_dns_spf_dmarc_dkim_auditor.md](./tools/net_dns_spf_dmarc_dkim_auditor.md) |
| `net_http_security_headers_grader` | 1 cr ($0.002) | HTTP Security Headers Grader & Hardening Generator | [docs/tools/net_http_security_headers_grader.md](./tools/net_http_security_headers_grader.md) |
| `sec_jwt_structural_auditor` | 1 cr ($0.002) | Offline JWT Structural Decoder & Security Auditor | [docs/tools/sec_jwt_structural_auditor.md](./tools/sec_jwt_structural_auditor.md) |
| `sec_hash_hmac_digest_suite` | 1 cr ($0.002) | Cryptographic Hash & HMAC Digest Suite | [docs/tools/sec_hash_hmac_digest_suite.md](./tools/sec_hash_hmac_digest_suite.md) |
| `sec_cvss_v31_score_calculator` | 1 cr ($0.002) | FIRST CVSS v3.1 Vector & Roundup Score Calculator | [docs/tools/sec_cvss_v31_score_calculator.md](./tools/sec_cvss_v31_score_calculator.md) |
| `sec_cwe_owasp_lookup` | 1 cr ($0.002) | D1 MITRE CWE & OWASP Top 10 / LLM Top 10 Lookup | [docs/tools/sec_cwe_owasp_lookup.md](./tools/sec_cwe_owasp_lookup.md) |
| `sec_spdx_license_compatibility` | 1 cr ($0.002) | SPDX License Compatibility & Copyleft Risk Evaluator | [docs/tools/sec_spdx_license_compatibility.md](./tools/sec_spdx_license_compatibility.md) |
| `sec_iam_policy_least_privilege_auditor` | 1 cr ($0.002) | AWS IAM & S3 Policy Least-Privilege Auditor | [docs/tools/sec_iam_policy_least_privilege_auditor.md](./tools/sec_iam_policy_least_privilege_auditor.md) |
| `sec_secret_entropy_and_leak_detector` | 1 cr ($0.002) | Secret Regex & Shannon Entropy Leak Scanner | [docs/tools/sec_secret_entropy_and_leak_detector.md](./tools/sec_secret_entropy_and_leak_detector.md) |
| `net_iana_port_and_http_rfc_lookup` | 1 cr ($0.002) | D1 IANA Ports & HTTP Status RFC Lookup | [docs/tools/net_iana_port_and_http_rfc_lookup.md](./tools/net_iana_port_and_http_rfc_lookup.md) |

## DevOps, Scheduling & Cloud Infrastructure (`devops-infra` — 12 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `ops_cron_quartz_systemd_transpiler` | 1 cr ($0.002) | Cron / Quartz / EventBridge / Systemd Timer Transpiler | [docs/tools/ops_cron_quartz_systemd_transpiler.md](./tools/ops_cron_quartz_systemd_transpiler.md) |
| `ops_ical_rrule_expander` | 1 cr ($0.002) | RFC 5545 iCalendar RRULE & DST Timezone Expander | [docs/tools/ops_ical_rrule_expander.md](./tools/ops_ical_rrule_expander.md) |
| `ops_business_days_and_sla_calculator` | 1 cr ($0.002) | US Federal & NYSE Business Days & SLA Deadline Calculator | [docs/tools/ops_business_days_and_sla_calculator.md](./tools/ops_business_days_and_sla_calculator.md) |
| `ops_semver_constraint_resolver` | 1 cr ($0.002) | SemVer 2.0 & npm Constraint Range Resolver | [docs/tools/ops_semver_constraint_resolver.md](./tools/ops_semver_constraint_resolver.md) |
| `ops_logs_to_otlp_normalizer` | 1 cr ($0.002) | Multi-Format Logs to OTLP JSON Normalizer & Percentile Analyzer | [docs/tools/ops_logs_to_otlp_normalizer.md](./tools/ops_logs_to_otlp_normalizer.md) |
| `ops_docker_compose_to_k8s_manifests` | 1 cr ($0.002) | Docker Compose to Hardened Kubernetes Manifests Generator | [docs/tools/ops_docker_compose_to_k8s_manifests.md](./tools/ops_docker_compose_to_k8s_manifests.md) |
| `ops_config_env_tfvars_k8s_converter` | 1 cr ($0.002) | Config Transmuter (.env / .tfvars / K8s ConfigMap / wrangler.toml) | [docs/tools/ops_config_env_tfvars_k8s_converter.md](./tools/ops_config_env_tfvars_k8s_converter.md) |
| `ops_slo_error_budget_calculator` | 1 cr ($0.002) | SLO Error Budget & SRE Multi-Window Burn-Rate Calculator | [docs/tools/ops_slo_error_budget_calculator.md](./tools/ops_slo_error_budget_calculator.md) |
| `ops_sql_static_safety_linter` | 1 cr ($0.002) | Static SQL Safety & Injection Linter | [docs/tools/ops_sql_static_safety_linter.md](./tools/ops_sql_static_safety_linter.md) |
| `ops_regex_redos_and_match_tester` | 1 cr ($0.002) | Static ReDoS Vulnerability Scanner & Bounded Match Tester | [docs/tools/ops_regex_redos_and_match_tester.md](./tools/ops_regex_redos_and_match_tester.md) |
| `ops_github_actions_security_auditor` | 1 cr ($0.002) | GitHub Actions Workflow Security & Supply-Chain Auditor | [docs/tools/ops_github_actions_security_auditor.md](./tools/ops_github_actions_security_auditor.md) |
| `ops_cloud_storage_egress_tco_planner` | 1 cr ($0.002) | Cloud Storage & Egress TCO Planner (R2 / D1 vs AWS S3 vs GCS) | [docs/tools/ops_cloud_storage_egress_tco_planner.md](./tools/ops_cloud_storage_egress_tco_planner.md) |

## API Transpilation, Schema & Clinical/Tabular Data (`api-schema-data` — 12 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `api_curl_har_postman_transpiler` | 1 cr ($0.002) | cURL / HAR / Postman API Transpiler | [docs/tools/api_curl_har_postman_transpiler.md](./tools/api_curl_har_postman_transpiler.md) |
| `api_json_sql_to_multilang_codegen` | 1 cr ($0.002) | JSON / SQL DDL Multi-Language Codegen | [docs/tools/api_json_sql_to_multilang_codegen.md](./tools/api_json_sql_to_multilang_codegen.md) |
| `api_openapi_json_schema_breaking_diff` | 1 cr ($0.002) | OpenAPI 3.x & JSON Schema Breaking Change Detector | [docs/tools/api_openapi_json_schema_breaking_diff.md](./tools/api_openapi_json_schema_breaking_diff.md) |
| `api_graphql_sdl_to_json_schema` | 1 cr ($0.002) | GraphQL SDL to JSON Schema 2020-12 & TypeScript | [docs/tools/api_graphql_sdl_to_json_schema.md](./tools/api_graphql_sdl_to_json_schema.md) |
| `data_hl7v2_x12_clinical_scrubber_to_fhir` | 2 cr ($0.004) | HL7 v2 / X12 835/837 HIPAA Safe-Harbor Scrubber & FHIR R4 Bundle | [docs/tools/data_hl7v2_x12_clinical_scrubber_to_fhir.md](./tools/data_hl7v2_x12_clinical_scrubber_to_fhir.md) |
| `data_json_deep_diff_rfc6902` | 1 cr ($0.002) | Deterministic JSON Deep Diff (RFC 6902 + RFC 7396) | [docs/tools/data_json_deep_diff_rfc6902.md](./tools/data_json_deep_diff_rfc6902.md) |
| `data_relational_join_group_pivot` | 2 cr ($0.004) | In-Memory Relational Join, Filter, Group-By & Pivot Engine | [docs/tools/data_relational_join_group_pivot.md](./tools/data_relational_join_group_pivot.md) |
| `data_timeseries_anomaly_and_forecast` | 1 cr ($0.002) | Time-Series Anomaly Detector & Holt Linear Forecaster | [docs/tools/data_timeseries_anomaly_and_forecast.md](./tools/data_timeseries_anomaly_and_forecast.md) |
| `data_stats_and_ab_significance` | 1 cr ($0.002) | Descriptive Statistics, Correlation, Welch t-Test & A/B Significance | [docs/tools/data_stats_and_ab_significance.md](./tools/data_stats_and_ab_significance.md) |
| `data_fuzzy_entity_deduplicator` | 1 cr ($0.002) | Fuzzy Entity Clustering & Double Metaphone Deduplicator | [docs/tools/data_fuzzy_entity_deduplicator.md](./tools/data_fuzzy_entity_deduplicator.md) |
| `data_xml_yaml_toml_ini_converter` | 1 cr ($0.002) | XML / YAML / TOML / INI / Sorted-JSON Converter | [docs/tools/data_xml_yaml_toml_ini_converter.md](./tools/data_xml_yaml_toml_ini_converter.md) |
| `data_columnar_parquet_arrow_bq_planner` | 1 cr ($0.002) | Parquet / Arrow IPC / DuckDB / BigQuery Schema & Codec Planner | [docs/tools/data_columnar_parquet_arrow_bq_planner.md](./tools/data_columnar_parquet_arrow_bq_planner.md) |

## Global Reference, Trade Engineering & Discovery (`global-ref-eng` — 12 tools)

| Tool | Cost | Summary | Spec |
| :--- | :--- | :--- | :--- |
| `ref_country_iso_calling_vat_lookup` | 1 cr ($0.002) | Global Country ISO, Calling Code, Currency, VAT & IBAN Lookup | [docs/tools/ref_country_iso_calling_vat_lookup.md](./tools/ref_country_iso_calling_vat_lookup.md) |
| `ref_us_zip_to_county_timezone` | 1 cr ($0.002) | US ZIP5 / SCF3 to County FIPS, CBSA & IANA Timezone Resolver | [docs/tools/ref_us_zip_to_county_timezone.md](./tools/ref_us_zip_to_county_timezone.md) |
| `ref_phone_e164_normalizer` | 1 cr ($0.002) | ITU-T E.164 & RFC 3966 Phone Number Normalizer | [docs/tools/ref_phone_e164_normalizer.md](./tools/ref_phone_e164_normalizer.md) |
| `ref_barcode_gtin_isbn_vin_validator` | 1 cr ($0.002) | Barcode (UPC/EAN/GTIN), ISBN, ISSN, IMEI & ISO 3779 VIN Validator | [docs/tools/ref_barcode_gtin_isbn_vin_validator.md](./tools/ref_barcode_gtin_isbn_vin_validator.md) |
| `eng_dimensional_unit_converter` | 1 cr ($0.002) | 120+ Unit Engineering & US Survey Dimensional Converter | [docs/tools/eng_dimensional_unit_converter.md](./tools/eng_dimensional_unit_converter.md) |
| `eng_psychrometrics_hvac_calc` | 1 cr ($0.002) | ASHRAE Psychrometrics, Heat Index, Wind Chill & HVAC Load Tons | [docs/tools/eng_psychrometrics_hvac_calc.md](./tools/eng_psychrometrics_hvac_calc.md) |
| `eng_electrical_nec_voltage_drop` | 1 cr ($0.002) | NEC 1-Phase & 3-Phase Voltage Drop & Conductor Sizing Calculator | [docs/tools/eng_electrical_nec_voltage_drop.md](./tools/eng_electrical_nec_voltage_drop.md) |
| `eng_roofing_material_takeoff` | 1 cr ($0.002) | Roofing Pitch Multiplier & Complete Material Takeoff Calculator | [docs/tools/eng_roofing_material_takeoff.md](./tools/eng_roofing_material_takeoff.md) |
| `eng_color_wcag_apca_contrast` | 1 cr ($0.002) | WCAG 2.1, WCAG 3 APCA & OKLCH Color Contrast Engine | [docs/tools/eng_color_wcag_apca_contrast.md](./tools/eng_color_wcag_apca_contrast.md) |
| `eng_html_to_clean_markdown_extractor` | 1 cr ($0.002) | Token-Lean HTML to Clean Markdown, Metadata & JSON-LD Extractor | [docs/tools/eng_html_to_clean_markdown_extractor.md](./tools/eng_html_to_clean_markdown_extractor.md) |
| `eng_markdown_toc_and_table_formatter` | 1 cr ($0.002) | Markdown Heading TOC, GFM Table Aligner & Anchor Linter | [docs/tools/eng_markdown_toc_and_table_formatter.md](./tools/eng_markdown_toc_and_table_formatter.md) |
| `ref_catalog_search_proteus_tools` | FREE | Proteus 106-Tool Catalog Search & Discovery Hook (Free) | [docs/tools/ref_catalog_search_proteus_tools.md](./tools/ref_catalog_search_proteus_tools.md) |

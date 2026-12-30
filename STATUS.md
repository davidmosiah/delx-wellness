# Delx Wellness — Ecosystem Status

_Auto-generated from `registry.json` on 2026-12-30 by `scripts/sync-registry.mjs`. Do not hand-edit — re-run the script._

## Agent profiles

| Profile | npm version | Status |
|---|---|---|
| [Delx Wellness for Hermes](https://github.com/davidmosiah/delx-wellness-hermes) | `0.3.11` | active |
| [Delx Wellness for OpenClaw](https://github.com/davidmosiah/delx-wellness-openclaw) | `0.2.3` | active |

## Meta-connectors

| Meta-connector | Package | npm version | Composes |
|---|---|---|---|
| [Delx Living Body](https://github.com/davidmosiah/delx-living-body) | `delx-living-body` | `0.3.7` | 6 tools |

## Connectors

| Connector | Package | npm version | Quality | Signals |
|---|---|---|---|---|
| [Apple Health](https://github.com/davidmosiah/apple-health-mcp) | `apple-health-mcp-unofficial` | `0.8.1` | agent_ready | activity, sleep, heart_rate, hrv… |
| [Eight Sleep](https://github.com/davidmosiah/eight-sleep-mcp) | `eight-sleep-mcp-unofficial` | `0.2.13` | context_ready | profile, device, temperature_program, alarms… |
| [Fitbit](https://github.com/davidmosiah/fitbit-mcp) (paused) | `fitbit-mcp-unofficial` | `0.7.0` | agent_ready | profile, devices, activity, sleep… |
| [Garmin Connect](https://github.com/davidmosiah/garmin-mcp) | `garmin-mcp-unofficial` | `0.8.0` | context_ready | profile, devices, daily_movement, sleep… |
| [Google Health](https://github.com/davidmosiah/google-health-mcp) | `google-health-mcp-unofficial` | `0.8.0` | agent_ready | identity, profile, settings, steps… |
| [Oura Ring](https://github.com/davidmosiah/oura-mcp) | `oura-mcp-unofficial` | `0.8.0` | agent_ready | personal_info, readiness, sleep, activity… |
| [Polar](https://github.com/davidmosiah/polar-mcp) | `polar-mcp-unofficial` | `0.6.0` | agent_ready | account, devices, activity, calendar… |
| [Samsung Health](https://github.com/davidmosiah/samsung-health-mcp) | `samsung-health-mcp-unofficial` | `0.8.1` | agent_ready | activity, steps, sleep, heart_rate… |
| [Strava](https://github.com/davidmosiah/strava-mcp) (paused) | `strava-mcp-unofficial` | `0.7.0` | context_ready | athlete, activities, activity_details, activity_streams… |
| [Wellness Air](https://github.com/davidmosiah/wellness-air) | `wellness-air` | `0.8.0` | agent_ready | PM2.5, PM10, CO2, VOC… |
| [Wellness CGM](https://github.com/davidmosiah/wellness-cgm-mcp) | `wellness-cgm-mcp` | `0.6.4` | agent_ready | Glucose, TIR, GMI, Meal Response… |
| [Wellness Cycle Coach](https://github.com/davidmosiah/wellness-cycle-coach) | `wellness-cycle-coach` | `0.5.0` | agent_ready | Phase Detection, Cycle Length, Phase Nutrition, Phase Training… |
| [Nourish MCP](https://github.com/davidmosiah/wellness-nourish) | `wellness-nourish` | `0.9.0` | context_ready | food_search, br_local_food_search, taco_food_search, open_food_facts_name_search… |
| [WHOOP](https://github.com/davidmosiah/whoop-mcp) | `whoop-mcp-unofficial` | `0.7.0` | context_ready | profile, body, recovery, cycles… |
| [Withings](https://github.com/davidmosiah/withings-mcp) | `withings-mcp-unofficial` | `0.6.0` | agent_ready | body_measures, daily_activity, workouts, sleep… |
| Exercise Catalog MCP | `exercise-catalog-mcp-private` | `—` | context_ready | exercise_search, exercise_details, workout_templates, wellness_context_intake… |
| [Google Ads MCP](https://github.com/davidmosiah/google-ads-mcp-unofficial) | `google-ads-mcp-unofficial` | `0.1.8` | agent_ready | non_wellness, agent_tool, advertising_operations, list_accounts… |

## Peer catalog hops (not Delx-operated)

Independent projects. Delx does not publish, pin, or support them. Never send personal or health data to remote reference services. Not medical advice.

| Peer | Maintainer | License | Shared contract |
|---|---|---|---|
| [Xiaomi Mi Fitness](https://github.com/shkyyy18/mi_fitness_data_bridge) | `shkyyy18` | AGPL-3.0-only | agent-safe-series/v1 |
| [Health Vietnam](https://github.com/healthvietnam/healthvietnam.com) | `healthvietnam` | CC-BY-4.0 | — |

## Snapshot

- **Total public connectors**: 16
- **Private lab connectors**: 1
- **Meta-connectors**: 1
- **Profile packs**: 2
- **Peer catalog hops**: 2
- **Last registry update**: 2026-12-30

See [registry.json](registry.json) for the canonical machine-readable manifest.

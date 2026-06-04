// FIT2179 Data Visualisation 2 — Australia's Migration Tides
// vega_lite_vis.js

const embedOpts = {
  actions: { export: true, source: false, compiled: false, editor: false },
  renderer: "svg",
  config: {
    background: "transparent",
    axis: { labelColor: "#333", titleColor: "#333", gridColor: "#e8e8e8" },
    legend: { labelColor: "#333", titleColor: "#333" },
    title: { color: "#1a2e3b", subtitleColor: "#5a7080" },
    view: { stroke: "transparent" }
  }
};

vegaEmbed("#chart1",  "js/chart1_area.vg.json",          embedOpts).catch(console.error);
vegaEmbed("#chart2",  "js/chart2_nom_bar.vg.json",        embedOpts).catch(console.error);
vegaEmbed("#chart3",  "js/chart3_visa_stacked.vg.json",   embedOpts).catch(console.error);
vegaEmbed("#chart4",  "js/chart4_bump.vg.json",           embedOpts).catch(console.error);
vegaEmbed("#chart5",  "js/chart5_students.vg.json",       embedOpts).catch(console.error);
vegaEmbed("#chart6",  "js/chart6_state_map.vg.json",      embedOpts).catch(console.error);
vegaEmbed("#chart7",  "js/chart7_state_bars.vg.json",     embedOpts).catch(console.error);
vegaEmbed("#chart8",  "js/chart8_small_multiples.vg.json",embedOpts).catch(console.error);
vegaEmbed("#chart9",  "js/chart9_lga_map.vg.json",        embedOpts).catch(console.error);
vegaEmbed("#chart10", "js/chart10_scatter.vg.json",       embedOpts).catch(console.error);
vegaEmbed("#chart11", "js/chart11_components.vg.json",    embedOpts).catch(console.error);
vegaEmbed("#chart12", "js/chart12_visitor_line.vg.json",  embedOpts).catch(console.error);
vegaEmbed("#chart13", "js/chart13_radial.vg.json",        embedOpts).catch(console.error);

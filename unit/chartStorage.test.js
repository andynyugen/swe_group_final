import { describe, test, expect, beforeEach } from 'vitest';
import {
  saveChart,
  loadAllSavedCharts,
  loadSavedChart,
  updateCurrentChartData,
  loadCurrentChartData,
  deleteChart,
  createEmptyChart
} from '../src/lib/chartStorage';


describe("chartStorage (non-browser environment)", () => {
  // Example chart to re-use for tests
  const exampleChart = {
    type: "line",
    data: [1, 2],
    xLabel: "X",
    yLabel: "Y",
    title: "Test Chart",
    color: "#F97316",
    imageData: ""
  };
  
  beforeEach(() => {
    global.window = undefined; // Force non-browser mode
    
    // Clean up all charts stored in memory
    const charts = loadAllSavedCharts();
    for (let i = charts.length - 1; i >= 0; i--) {
      deleteChart(i);
    }
    
  });

  // Test saveChart without index parameter
  test("saveChart(): saves a new chart and retrieves it", () => {
    const chart = exampleChart;

    // Save chart and store it
    saveChart(chart, null);
    const charts = loadAllSavedCharts();

    // Should be array of 1 chart
    expect(charts.length).toBe(1);
    // Verify chart was properly saved
    expect(charts[0]).toEqual(exampleChart);
  });

  // Test saveChart with index parameter
  test("saveChart(): updates/replaces a chart at a given index", () => {
    // Save original chart
    const chart = exampleChart;
    saveChart(chart, null);

    // Update original chart and save/replace
    const updatedChart = { ...chart, title: "Updated Title" };
    saveChart(updatedChart, 0);

    // Load all charts
    const charts = loadAllSavedCharts();

    // Should still be only 1 chart
    expect(charts.length).toBe(1);

    // Verify the chart has updated title
    expect(charts[0].title).toBe("Updated Title");
  });

  // Test loadSavedChart
  test("loadSavedChart(): loads a chart by index", () => {
    const chart = exampleChart;

    // Save chart
    saveChart(chart, null);

    // Load chart by index (0 <- first chart)
    const loadedChart = loadSavedChart(0);
    expect(loadedChart).toEqual(chart);
  });

  // Test loadAllSavedCharts
  test("loadAllSavedCharts(): loads all charts saved", () => {
    // Save chart 1
    const chart1 = exampleChart;
    saveChart(chart1, null);

     // Save chart 2
    const chart2 = {
      type: "line",
      data: [2, 4],
      xLabel: "X",
      yLabel: "Y",
      title: "Chart 2",
      color: "#F97316",
      imageData: ""
    };
    saveChart(chart2, null);

    // Retrieve all saved charts
    const charts = loadAllSavedCharts();
    expect(charts.length).toEqual(2);
    // Ensure charts are saved in correct order/index
    expect(charts[0]).toBe(exampleChart);
    expect(charts[1]).toBe(chart2);
  });

  // Test updateCurrentCharData
  test("updateCurrentCharData(): updates chart data", () => {
    // Update current chart with example chart inputs
    updateCurrentChartData(exampleChart);

    // Verify current chart is inputted with correct data
    const originalChart = loadCurrentChartData();
    expect(originalChart).toEqual(exampleChart)

    // Update current chart with new chart inputs/data
    const updatedChart = {
      type: "line",
      data: [3, 6, 9],
      xLabel: "time",
      yLabel: "value",
      title: "Updated Chart",
      color: "#F97316",
      imageData: ""
    };
    updateCurrentChartData(updatedChart);

    // Verify current chart is inputted with updated data
    const newChart = loadCurrentChartData();
    expect(newChart).toEqual(updatedChart);
  });

  // Test loadCurrentCharData
  test("loadCurrentCharData(): loads chart if data is set", () => {
    // Input example chart data
    updateCurrentChartData(exampleChart);

    // Load the chart, but not save
    const loadedChart = loadCurrentChartData();

    // Verify the loaded chart is equal to the example chart
    expect(loadedChart).toEqual(exampleChart);
  });
  
  // Test loadCurrentChartData when no current inputs
  test("loadCurrentCharData(): loads empty chart if current data is not set", () => {
    // Create empty chart
    updateCurrentChartData({});
    const chart = loadCurrentChartData();

    // Verify empty chart is loaded
    expect(chart).toEqual(createEmptyChart());
  });

  // Test deleteChart
  test("deleteChart(): deletes a chart by index", () => {
    // Save chart at index 0
    const chart = exampleChart
    saveChart(chart, null);

    // Delete the chart
    deleteChart(0);

    // Load all charts
    const charts = loadAllSavedCharts();
    // Verify that there are 0 charts
    expect(charts.length).toEqual(0);
  });

  // Test createEmptyChart
  test("createEmptyChart(): createEmptyChart returns correct defaults", () => {
    const emptyChart = createEmptyChart(); // Arrange
    
    // Inputs of an empty default chart
    const result = { // Act
      type: undefined,
      data: [],
      xLabel: "",
      yLabel: "",
      title: "",
      color: "#F97316",
      imageData: ""
    }
    
    // Verify empty chart was created
    expect(emptyChart).toEqual(result); // Assert
  });

});

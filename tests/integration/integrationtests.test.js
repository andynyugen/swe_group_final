/**
 * @vitest-environment jsdom
 */
import { render, screen, cleanup, fireEvent } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, test, describe, beforeEach, afterEach, vi } from 'vitest';
import '@testing-library/jest-dom/vitest';
import Page from '../src/routes/line/+page.svelte';
import * as generateChart from '../../src/lib/generateChart';

describe('Integration Tests', () => {
	beforeEach(async () => {
		render(Page);

    // Clear any existing chart data before each test
		const clearButton = screen.getByText(/clear/i);
		await userEvent.click(clearButton);
	});

	afterEach(() => {
		cleanup();
	});

	test('clearing chart data', async () => {
    // Enter initial values
		const titleInput = screen.getByLabelText(/title/i);
		await userEvent.type(titleInput, 'Title');

		const colorInput = screen.getByLabelText(/color/i);
		fireEvent.input(colorInput, { target: { value: '#000000' } });

		const xLabel = screen.getByLabelText(/x label/i);
		await userEvent.type(xLabel, 'X Axis');

		const yLabel = screen.getByLabelText(/y label/i);
		await userEvent.type(yLabel, 'Y Axis');

		const xValueInput = screen.getByLabelText('X');
		await userEvent.type(xValueInput, '1');

		const yValueInput = screen.getByLabelText('Y');
		await userEvent.type(yValueInput, '1');

		const addButton = screen.getByText('+');
		await userEvent.click(addButton);

    var xValueInputs = screen.getAllByLabelText('X');
		await userEvent.type(xValueInputs[1], '2');

		var yValueInputs = screen.getAllByLabelText('Y');
		await userEvent.type(yValueInputs[1], '2');

    // CLick the clear button
		const clearButton = screen.getByText(/clear/i);
		await userEvent.click(clearButton);

    // Check only 1 set of x and y inputs remain
    var xValueInputs = screen.getAllByLabelText('X');
		var yValueInputs = screen.getAllByLabelText('Y');

    expect(xValueInputs.length).toBe(1);
    expect(yValueInputs.length).toBe(1);

    // Check all inputs are cleared
		expect(titleInput).toHaveValue('');
		expect(colorInput).toHaveValue('#f97316');
		expect(xLabel).toHaveValue('');
		expect(yLabel).toHaveValue('');
		expect(xValueInputs[0]).toHaveValue(null);
		expect(yValueInputs[0]).toHaveValue(null);
	});

	test('alerts displayed for missing chart data', async () => {
    // Setup a spy to mock the alert function
		const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    // Click the generate chart button
		const generateButton = screen.getByRole('button', { name: /generate chart/i });
		await userEvent.click(generateButton);

    // Expect the alert to be called with the correct message
		expect(alertSpy).toHaveBeenCalledWith('Error: No data specified!');
	});

	test('adding values in the chart builder', async () => {
    // Enter initial values
		const xValueInput = screen.getByLabelText('X');
		await userEvent.type(xValueInput, '1');

		const yValueInput = screen.getByLabelText('Y');
		await userEvent.type(yValueInput, '1');

		const addButton = screen.getByText('+');
		await userEvent.click(addButton);

		var xValueInputs = screen.getAllByLabelText('X');
		await userEvent.type(xValueInputs[1], '2');

		var yValueInputs = screen.getAllByLabelText('Y');
		await userEvent.type(yValueInputs[1], '2');

    // Check that two sets of inputs are present
		var xValueInputs = screen.getAllByLabelText('X');
		expect(xValueInputs[0]).toHaveValue(1);
		expect(xValueInputs[1]).toHaveValue(2);

		var yValueInputs = screen.getAllByLabelText('Y');
		expect(yValueInputs[0]).toHaveValue(1);
		expect(yValueInputs[1]).toHaveValue(2);
	});

	test('data correctly sent to chart generation function', async () => {
    // Enter initial values
		const titleInput = screen.getByLabelText(/title/i);
		await userEvent.type(titleInput, 'Title');

		const xLabel = screen.getByLabelText(/x label/i);
		await userEvent.type(xLabel, 'X Axis');

		const yLabel = screen.getByLabelText(/y label/i);
		await userEvent.type(yLabel, 'Y Axis');

		const xValueInput = screen.getByLabelText('X');
		await userEvent.type(xValueInput, '1');

		const yValueInput = screen.getByLabelText('Y');
		await userEvent.type(yValueInput, '1');

    // Set up a spy to mock the generateChart function
		const generateChartSpy = vi
			.spyOn(generateChart, 'generateChart')
			.mockResolvedValue({ imageData: 'http://example.com/chart.png' });

		const generateButton = screen.getByRole('button', { name: /generate chart/i });
		await userEvent.click(generateButton);

    // Expect the generateChart function to be called with the correct parameters
		expect(generateChartSpy).toHaveBeenCalledTimes(1);
		expect(generateChartSpy).toHaveBeenCalledWith(
			'line',
			expect.arrayContaining([
				expect.objectContaining({
					x: 1,
					y: 1
				})
			]),
			'X Axis',
			'Y Axis',
			'Title',
			'#F97316'
		);
	});
});

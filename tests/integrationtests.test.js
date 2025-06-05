/**
 * @vitest-environment jsdom
 */
import { render, fireEvent, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { describe, test, expect, beforeEach } from 'vitest';
import Page from '../src/routes/+page.svelte';

describe("Adding values in the chart builder", () => {
  beforeEach(async () => {
    render(Page);

    const titleInput = screen.getByLabelText(/title/i);
    await userEvent.type(titleInput, "Title");

    const xLabel = screen.getByLabelText(/x label/i);
    await userEvent.type(xLabel, "X Axis");

    const yLabel = screen.getByLabelText(/y label/i);
    await userEvent.type(yLabel, "Y Axis");
  });

  test("clear form", async () => {
    const xValueInput = screen.getByLabelText(/x/i);
    await userEvent.type(xValueInput, "1");

    const yValueInput = screen.getByLabelText(/y/i);
    await userEvent.type(yValueInput, "1");

    const addButton = screen.getByText("+");
    await userEvent.click(addButton);

    const clearButton = screen.getByText(/clear/i);
    await userEvent.click(clearButton);

    expect(xValueInput).toHaveDisplayValue("");
    expect(yValueInput).toHaveDisplayValue("");
  });
});
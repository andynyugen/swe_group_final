import { describe, test, expect } from "vitest";
import { sortPoints } from '../src/lib/sortPoints';

describe("sortPoints", () => {
    // Test sort of integers
    test("integers: sorts array of X/Y points by ascending X-value", () => {
      const input = [ // Arrange
        { x: "5", y: 3 },
        { x: "1", y: 2 },
        { x: "-3", y: 1 },
      ];
      
      const result = [ // Act
        { x: "-3", y: 1 },
        { x: "1", y: 2 },
        { x: "5", y: 3 },
      ];
  
      expect(sortPoints(input)).toEqual(result); // Assert
    });

    // test sort of decimals
    test("decimals: sorts array of X/Y points by ascending X-value", () => {
        const input = [ // Arrange
          { x: "1.56", y: 2 },
          { x: "1.55", y: 3 },
          { x: "1.57", y: 1 },
        ];

        const result = [ // Act
          { x: "1.55", y: 3 },
          { x: "1.56", y: 2 },
          { x: "1.57", y: 1 },
        ];

        expect(sortPoints(input)).toEqual(result); // Assert
    });

    // test sort a variety of numbers
    test("integers, decimals, negatives: sorts array of X/Y points by ascending X-value", () => {
      const input = [ // Arrange
        { x: "6.10", y: 4 },
        { x: "-3", y: -5 },
        { x: "8", y: 15 },
      ];

      const result = [ // Act
        { x: "-3", y: -5 },
        { x: "6.10", y: 4 },
        { x: "8", y: 15 },
      ];

      expect(sortPoints(input)).toEqual(result); // Assert
    });
});
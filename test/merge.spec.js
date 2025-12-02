"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const merge_1 = require("../src/merge");
describe("merge() function", () => {
    it("should merge 3 arrays correctly", () => {
        const c1 = [9, 7, 5, 3, 1]; // DESC
        const c2 = [0, 2, 4, 6]; // ASC
        const c3 = [1, 8]; // ASC
        const result = (0, merge_1.merge)(c1, c2, c3);
        expect(result).toEqual([0, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });
    it("should handle empty arrays", () => {
        expect((0, merge_1.merge)([], [], [])).toEqual([]);
        expect((0, merge_1.merge)([5, 3, 1], [], [2])).toEqual([1, 2, 3, 5]);
    });
});

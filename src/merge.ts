// merge three arrays without using sort()
// collection_1 = sorted DESC (max → min)
// collection_2, collection_3 = sorted ASC (min → max)

export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  // Reverse collection_1 to ASC without sort
  const col1 = reverseArray(collection_1);

  // Now all 3 collections sorted ascending
  return mergeThreeSorted(col1, collection_2, collection_3);
}

// Reverse array manually
function reverseArray(arr: number[]): number[] {
  const result: number[] = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

// Merge 3 sorted arrays like merge-sort
function mergeThreeSorted(a: number[], b: number[], c: number[]): number[] {
  const result: number[] = [];
  let i = 0,
    j = 0,
    k = 0;

  while (i < a.length || j < b.length || k < c.length) {
    const candidates = [];

    if (i < a.length) candidates.push({ value: a[i], source: "a" });
    if (j < b.length) candidates.push({ value: b[j], source: "b" });
    if (k < c.length) candidates.push({ value: c[k], source: "c" });

    // Find smallest manually (no sort allowed)
    let smallest = candidates[0];
    for (const item of candidates) {
      if (item.value < smallest.value) smallest = item;
    }

    result.push(smallest.value);

    if (smallest.source === "a") i++;
    else if (smallest.source === "b") j++;
    else k++;
  }

  return result;
}
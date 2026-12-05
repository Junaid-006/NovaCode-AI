import { Language } from "@/types/review";

export const SAMPLE_CODE: Record<Language, string> = {
  python: `def calculate_average(numbers):
    total = 0
    for number in numbers:
        total += number

    average = total / len(numbers)
    print("Average:", average)
    return average


scores = [78, 85, 92, 67, 88]
calculate_average(scores)
`,
  javascript: `function findDuplicates(items) {
  const duplicates = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items.length; j++) {
      if (items[i] === items[j]) {
        duplicates.push(items[i]);
      }
    }
  }
  return duplicates;
}

console.log(findDuplicates([1, 2, 3, 2, 4]));
`,
  java: `public class Main {
    public static double calculateAverage(int[] numbers) {
        int total = 0;
        for (int number : numbers) {
            total += number;
        }
        return total / numbers.length;
    }

    public static void main(String[] args) {
        int[] scores = {78, 85, 92, 67, 88};
        System.out.println(calculateAverage(scores));
    }
}
`,
  cpp: `#include <iostream>
#include <vector>
using namespace std;

double calculateAverage(const vector<int>& numbers) {
    int total = 0;
    for (int number : numbers) {
        total += number;
    }
    return total / numbers.size();
}

int main() {
    vector<int> scores = {78, 85, 92, 67, 88};
    cout << calculateAverage(scores) << endl;
    return 0;
}
`,
};

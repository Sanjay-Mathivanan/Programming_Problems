import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter First Number: ");
        int firstNumber = scanner.nextInt();
        System.out.print("Enter Second Number: ");
        int secondNumber = scanner.nextInt();

        int firstSum = (firstNumber / 100) + (firstNumber % 10);
        int secondSum = (secondNumber / 100) + (secondNumber % 10);
        int selectedNumber;

        if (firstSum > secondSum) {
            selectedNumber = firstNumber;
        } else {
            selectedNumber = secondNumber;
        }

        int result = (selectedNumber / 100) + ((selectedNumber / 10) % 10) + (selectedNumber % 10);

        System.out.println("Result = " + result);
        scanner.close();
    }
}

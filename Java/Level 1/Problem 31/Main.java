import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter Number: ");
        int number = scanner.nextInt();

        int result = (number / 100) + ((number / 10) % 10) + (number % 10);

        while (result >= 10) {
            result = (result / 10) + (result % 10);
        }

        System.out.println("Result = " + result);
        scanner.close();
    }
}

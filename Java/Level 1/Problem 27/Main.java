import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter Number: ");
        int number = scanner.nextInt();

        int digitSum = (number / 100) + ((number / 10) % 10) + (number % 10);
        String result;

        if (digitSum == 10) {
            result = "Success";
        } else {
            result = "Failure";
        }

        System.out.println("Result = " + result);
        scanner.close();
    }
}

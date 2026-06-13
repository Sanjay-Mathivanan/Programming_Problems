import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter Number: ");
        int number = scanner.nextInt();

        int result = number - ((number % 10 == number / 100) ? 5 : 0);

        System.out.println("Result = " + result);
        scanner.close();
    }
}

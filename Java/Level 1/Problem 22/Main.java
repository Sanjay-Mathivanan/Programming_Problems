import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter Number: ");
        int number = scanner.nextInt();

        int tenDigit = (number / 10) % 10;
        int result = number - (tenDigit % 2) * 5;

        System.out.println("Result = " + result);
        scanner.close();
    }
}

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter Number: ");
        int number = scanner.nextInt();

        int tensDigit = (number / 10) % 10;
        int hundredsDigit = (number / 100) % 10;
        int result = number - ((tensDigit == hundredsDigit) ? 5 : 0);

        System.out.println("Result = " + result);
        scanner.close();
    }
}

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter Number: ");
        int number = scanner.nextInt();

        int tensDigit = (number / 10) % 10;
        int hundredsDigit = (number / 100) % 10;
        String result;

        if (tensDigit + hundredsDigit == 10 && (tensDigit > 7 || hundredsDigit > 7)) {
            result = "Success";
        } else {
            result = "Failure";
        }

        System.out.println("Result = " + result);
        scanner.close();
    }
}

def main():
    first_number = int(input("Enter Number: "))
    second_number = int(input("Enter Number: "))

    first_tens = (first_number // 10) % 10
    second_tens = (second_number // 10) % 10

    if first_tens >= second_tens:
        selected_number = first_number
    else:
        selected_number = second_number

    hundreds_digit = (selected_number // 100) % 10
    ones_digit = selected_number % 10
    result = abs(ones_digit - hundreds_digit)

    print(f"Result = {result}")


if __name__ == "__main__":
    main()

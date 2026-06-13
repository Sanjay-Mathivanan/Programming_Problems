def main():
    first_number = int(input("Enter Number: "))
    second_number = int(input("Enter Number: "))

    first_edge_sum = (first_number // 100) % 10 + (first_number % 10)
    second_edge_sum = (second_number // 100) % 10 + (second_number % 10)

    if first_edge_sum >= second_edge_sum:
        selected_number = first_number
    else:
        selected_number = second_number

    result = (selected_number // 100) + ((selected_number // 10) % 10) + (selected_number % 10)

    print(f"Result = {result}")


if __name__ == "__main__":
    main()

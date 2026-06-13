def main():
    number = int(input("Enter Number: "))

    result = number - (number % 2) * 5

    print(f"Result = {result}")


if __name__ == "__main__":
    main()

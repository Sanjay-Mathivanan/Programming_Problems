def main():
    number = int(input("Enter Number: "))

    result = number - int((number % 10) == (number // 100)) * 5

    print(f"Result = {result}")


if __name__ == "__main__":
    main()

def main():
    number = int(input("Enter Number: "))

    result = ((number % 10) * 100) + (((number // 10) % 10) * 10) + (number // 100)

    print(f"Result = {result}")


if __name__ == "__main__":
    main()

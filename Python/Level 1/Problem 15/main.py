def main():
    number = int(input("Enter Number: "))

    result = (number // 100) * 100 + (number % 10) * 10 + ((number // 10) % 10)

    print(f"Result = {result}")


if __name__ == "__main__":
    main()

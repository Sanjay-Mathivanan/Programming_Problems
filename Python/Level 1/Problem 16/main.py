def main():
    number = int(input("Enter Number: "))

    result = ((number // 100) % 10) * 1000 + (number // 1000) * 100 + (number % 100)

    print(f"Result = {result}")


if __name__ == "__main__":
    main()

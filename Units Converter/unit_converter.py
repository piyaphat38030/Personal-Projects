import sys

def length_converter(value, from_unit, to_unit):
    units = {
        'm': 1.0,
        'cm': 0.01,
        'mm': 0.001,
        'km': 1000.0,
        'in': 0.0254,
        'ft': 0.3048,
        'yd': 0.9144,
        'mi': 1609.34
    }
    if from_unit not in units or to_unit not in units:
        raise ValueError('Unsupported unit')
    value_m = value * units[from_unit]
    return value_m / units[to_unit]

def weight_converter(value, from_unit, to_unit):
    units = {
        'kg': 1.0,
        'g': 0.001,
        'mg': 0.000001,
        'lb': 0.453592,
        'oz': 0.0283495
    }
    if from_unit not in units or to_unit not in units:
        raise ValueError('Unsupported unit')
    value_kg = value * units[from_unit]
    return value_kg / units[to_unit]

def main():
    print('Unit Converter')
    print('1. Length')
    print('2. Weight')
    choice = input('Choose conversion type (1/2): ')
    if choice == '1':
        value = float(input('Enter value: '))
        from_unit = input('From unit (m, cm, mm, km, in, ft, yd, mi): ')
        to_unit = input('To unit (m, cm, mm, km, in, ft, yd, mi): ')
        try:
            result = length_converter(value, from_unit, to_unit)
            print(f'{value} {from_unit} = {result} {to_unit}')
        except Exception as e:
            print('Error:', e)
    elif choice == '2':
        value = float(input('Enter value: '))
        from_unit = input('From unit (kg, g, mg, lb, oz): ')
        to_unit = input('To unit (kg, g, mg, lb, oz): ')
        try:
            result = weight_converter(value, from_unit, to_unit)
            print(f'{value} {from_unit} = {result} {to_unit}')
        except Exception as e:
            print('Error:', e)
    else:
        print('Invalid choice')

if __name__ == '__main__':
    main()

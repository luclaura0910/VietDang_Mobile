#import "NSDictionary+FormatValue.h"

@implementation NSDictionary (FormatValue)

- (NSInteger)integerValueForKey:(NSString*)key{
    return [self objectForKey:key] && ![[self objectForKey:key] isKindOfClass:[NSNull class]] ? [[self objectForKey:key] integerValue]:kUnknownValue;
}

- (int)intValueForKey:(NSString*)key{
    return [self objectForKey:key] && ![[self objectForKey:key] isKindOfClass:[NSNull class]] ?[[self objectForKey:key] intValue]:kUnknownValue;
}

- (float)floatValueForKey:(NSString*)key{
    return [self objectForKey:key] && ![[self objectForKey:key] isKindOfClass:[NSNull class]] ?[[self objectForKey:key] floatValue]:kUnknownValue;
}

- (long)longValueForKey:(NSString*)key{
    return [self objectForKey:key] && ![[self objectForKey:key] isKindOfClass:[NSNull class]] ?[[self objectForKey:key] longValue]:kUnknownValue;
}

- (double)doubleValueForKey:(NSString*)key{
    return [self objectForKey:key] && ![[self objectForKey:key] isKindOfClass:[NSNull class]] ?[[self objectForKey:key] doubleValue]:kUnknownValue;
}

- (NSString*)stringValueForKey:(NSString*)key{
    if ([[self objectForKey:key] isKindOfClass:[NSNumber class]]) {
        return [NSString stringWithFormat:@"%zd",[self integerValueForKey:key]];
    }
    
    return [[self objectForKey:key] isKindOfClass:[NSString class]] ? [self objectForKey:key]:@"";
}

- (NSDate*)dateFromTimeStampForKey:(NSString*)key{
     return [NSDate dateWithTimeIntervalSince1970:[self integerValueForKey:key]];
}

- (BOOL)boolValueForKey:(NSString*)key{
    return [[self objectForKey:key] boolValue] && ![[self objectForKey:key] isKindOfClass:[NSNull class]] && ![[self objectForKey:key] isKindOfClass:[NSString class]] ?[[self objectForKey:key] boolValue]:NO;
}

- (NSArray*)arrayFromKey:(NSString*)key{
    return [self objectForKey:key] && ![[self objectForKey:key] isKindOfClass:[NSNull class]] ? [self objectForKey:key]:[NSArray new];
}

- (NSDictionary*)dictionaryForKey:(NSString*)key{
    
    return [[self objectForKey:key] isKindOfClass:[NSDictionary class]] ? [self objectForKey:key]:@{};
}

@end
